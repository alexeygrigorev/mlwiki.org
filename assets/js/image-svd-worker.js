import {singularComponents} from "./linear-algebra-math.js";

self.onmessage = ({data: {pixels, width, height}}) => {
  try {
    // Decompose the three channels independently. Reuse the decomposition
    // for grayscale input, including the built-in worked example.
    const grayscale = pixels.every((value, i) => i % 4 !== 0 ||
      (value === pixels[i + 1] && value === pixels[i + 2]));
    const channels = [];
    for (let channel = 0; channel < (grayscale ? 1 : 3); channel++) {
      const matrix = Array.from({length: height}, (_, y) =>
        Array.from({length: width}, (_, x) => pixels[4 * (y * width + x) + channel]));
      channels.push(singularComponents(matrix));
    }
    self.postMessage(grayscale ? [channels[0], channels[0], channels[0]] : channels);
  } catch (error) {
    self.postMessage({error: "The image decomposition failed. Try another image."});
  }
};
