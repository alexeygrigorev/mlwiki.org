const root = document.querySelector(".image-svd");
const fileInput = root.querySelector("input[type=file]");
const rankInput = root.querySelector("input[type=range]");
const reset = root.querySelector("button");
const status = root.querySelector(".la-result");
const [original, approximation] = root.querySelectorAll("canvas");
const source = original.getContext("2d", {willReadFrequently: true, alpha: false});
const target = approximation.getContext("2d", {alpha: false});
const maxSide = 128;
let worker;
let components;
let generation = 0;
let frame;

function prepare(width, height) {
  original.width = approximation.width = width;
  original.height = approximation.height = height;
  source.fillStyle = "white";
  source.fillRect(0, 0, width, height);
}

function stop() {
  worker?.terminate();
  cancelAnimationFrame(frame);
  components = null;
  rankInput.disabled = true;
}

function render() {
  const rank = rankInput.valueAsNumber;
  const {width, height} = original;
  const image = target.createImageData(width, height);
  let retained = 0;
  let total = 0;
  components.forEach((channel, index) => {
    const values = new Float64Array(width * height);
    channel.forEach(({sigma, left, right}, k) => {
      total += sigma * sigma;
      if (k >= rank) return;
      retained += sigma * sigma;
      for (let y = 0; y < height; y++) {
        const offset = y * width;
        for (let x = 0; x < width; x++) values[offset + x] += left[y] * right[x];
      }
    });
    values.forEach((value, pixel) => { image.data[4 * pixel + index] = value; });
  });
  for (let i = 3; i < image.data.length; i += 4) image.data[i] = 255;
  target.putImageData(image, 0, 0);
  const energy = total ? (100 * retained / total).toFixed(2) : "100.00";
  status.textContent = `${width} × ${height} pixels · Rank ${rank} of ${rankInput.max} · ${energy}% of squared pixel intensity retained before clipping`;
}

function decompose(rankLimit) {
  const {width, height} = original;
  const {data: pixels} = source.getImageData(0, 0, width, height);
  status.textContent = `Decomposing ${width} × ${height} pixels…`;
  worker = new Worker(new URL("./image-svd-worker.js", import.meta.url), {type: "module"});
  worker.onmessage = ({data}) => {
    worker.terminate();
    if (data.error) {
      status.textContent = data.error;
      return;
    }
    components = data;
    rankInput.max = rankLimit ?? data[0].length;
    rankInput.value = 1;
    rankInput.disabled = false;
    render();
  };
  worker.onerror = () => {
    worker.terminate();
    status.textContent = "The image decomposition failed. Try another image.";
  };
  worker.postMessage({pixels, width, height}, [pixels.buffer]);
}

function workedPattern() {
  generation++;
  stop();
  fileInput.value = "";
  const matrix = [[1, 2], [3, 4], [5, 6]];
  const block = 40;
  prepare(block * matrix[0].length, block * matrix.length);
  matrix.forEach((row, y) => row.forEach((value, x) => {
    const shade = value * 42;
    source.fillStyle = `rgb(${shade} ${shade} ${shade})`;
    source.fillRect(x * block, y * block, block, block);
  }));
  decompose(matrix[0].length);
}

fileInput.addEventListener("change", async () => {
  const [file] = fileInput.files;
  if (!file) return;
  const request = ++generation;
  stop();
  status.textContent = "Reading image…";
  try {
    const bitmap = await createImageBitmap(file);
    try {
      if (request !== generation) return;
      const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
      prepare(Math.max(1, Math.round(bitmap.width * scale)), Math.max(1, Math.round(bitmap.height * scale)));
      source.drawImage(bitmap, 0, 0, original.width, original.height);
      decompose();
    } finally {
      bitmap.close();
    }
  } catch {
    if (request === generation) {
      status.textContent = "This image could not be read. Choose another image or reset to the worked pattern.";
    }
  }
});
rankInput.addEventListener("input", () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(render);
});
reset.addEventListener("click", workedPattern);
fileInput.disabled = reset.disabled = false;
workedPattern();
