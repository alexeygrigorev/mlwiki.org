/* MLWiki sampling simulator. Dependency-free. Core exported for Node. */
(function (global) {
  "use strict";
  var DEFAULT_SEED = 42;
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function distInfo(dist, p) {
    if (dist === "uniform") return { mean: 0.5, variance: 1 / 12, sd: Math.sqrt(1 / 12) };
    if (dist === "dice") return { mean: 3.5, variance: 35 / 12, sd: Math.sqrt(35 / 12) };
    if (dist === "bernoulli") { var q = (p == null ? 0.5 : p); return { mean: q, variance: q * (1 - q), sd: Math.sqrt(q * (1 - q)) }; }
    throw new Error("Unknown distribution: " + dist);
  }
  function draw(rng, dist, p) {
    var u = rng();
    if (dist === "uniform") return u;
    if (dist === "dice") return 1 + Math.floor(u * 6);
    if (dist === "bernoulli") return u < (p == null ? 0.5 : p) ? 1 : 0;
    throw new Error("Unknown distribution: " + dist);
  }
  function runLLN(opts) {
    opts = opts || {};
    var dist = opts.dist || "uniform", p = opts.p, seed = opts.seed == null ? DEFAULT_SEED : opts.seed;
    var total = opts.total || 200, batch = opts.batch || 10;
    var rng = mulberry32(seed), info = distInfo(dist, p);
    var sum = 0, running = [], draws = [];
    for (var i = 0; i < total; i++) {
      var v = draw(rng, dist, p); draws.push(v); sum += v;
      if ((i + 1) % batch === 0 || i === total - 1) running.push({ n: i + 1, mean: sum / (i + 1) });
    }
    return { dist: dist, seed: seed, trueMean: info.mean, trueSd: info.sd, draws: draws, running: running, finalMean: sum / total, total: total };
  }
  function histogram(values, bins) {
    bins = bins || 10;
    var min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    if (max === min) max = min + 1;
    var w = (max - min) / bins, counts = new Array(bins).fill(0), edges = [];
    values.forEach(function (v) { var b = Math.min(bins - 1, Math.floor((v - min) / w)); counts[b]++; });
    for (var i = 0; i <= bins; i++) edges.push(min + i * w);
    return { counts: counts, edges: edges, min: min, max: max };
  }
  function runCLT(opts) {
    opts = opts || {};
    var dist = opts.dist || "uniform", p = opts.p, n = opts.n || 10, count = opts.count || 500;
    var seed = opts.seed == null ? DEFAULT_SEED : opts.seed;
    var rng = mulberry32(seed), info = distInfo(dist, p), means = [];
    for (var i = 0; i < count; i++) { var s = 0; for (var j = 0; j < n; j++) s += draw(rng, dist, p); means.push(s / n); }
    var m = means.reduce(function (a, b) { return a + b; }, 0) / count;
    var sd = Math.sqrt(means.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / count);
    return { dist: dist, seed: seed, n: n, count: count, means: means, empiricalMean: m, empiricalSd: sd, theoreticalMean: info.mean, theoreticalSd: info.sd / Math.sqrt(n), histogram: histogram(means, 10) };
  }
  var core = { mulberry32: mulberry32, distInfo: distInfo, draw: draw, runLLN: runLLN, runCLT: runCLT, histogram: histogram, DEFAULT_SEED: DEFAULT_SEED };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiSamplingSimulator = core;
  if (typeof document === "undefined") return;
  function fmt(x) { return Number(x).toPrecision(6).replace(/\.?0+$/, ""); }
  function init(root) {
    var cfg = {}; try { cfg = JSON.parse(root.getAttribute("data-config") || "{}"); } catch (e) {}
    var mode = cfg.mode || "lln";
    var distSel = root.querySelector(".samp-dist"), pIn = root.querySelector(".samp-p"), out = root.querySelector(".samp-out"), canvas = root.querySelector(".samp-canvas");
    function readP() { var v = parseFloat(pIn.value); return isNaN(v) ? 0.5 : Math.min(1, Math.max(0, v)); }
    function drawPlot(points, target) {
      if (!canvas || !canvas.getContext) { return; }
      var ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height; ctx.clearRect(0, 0, W, H);
      var vals = points.map(function (d) { return d.mean; }).concat([target]);
      var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals); if (hi === lo) { hi += 0.1; lo -= 0.1; }
      function Y(v) { return H - 8 - (v - lo) / (hi - lo) * (H - 16); }
      ctx.strokeStyle = "#c00"; ctx.beginPath(); ctx.moveTo(0, Y(target)); ctx.lineTo(W, Y(target)); ctx.stroke();
      ctx.strokeStyle = "#06c"; ctx.beginPath();
      points.forEach(function (d, i) { var x = points.length > 1 ? i / (points.length - 1) * (W - 4) + 2 : 2; i ? ctx.lineTo(x, Y(d.mean)) : ctx.moveTo(x, Y(d.mean)); }); ctx.stroke();
    }
    function run() {
      var dist = distSel.value, p = readP();
      root.querySelector(".samp-p-row").style.display = dist === "bernoulli" ? "" : "none";
      try {
        if (mode === "lln") {
          var total = parseInt(root.querySelector(".samp-total").value, 10) || 200;
          var r = runLLN({ dist: dist, p: p, total: total, batch: Math.max(1, Math.floor(total / 50)) });
          drawPlot(r.running, r.trueMean);
          out.textContent = "Seed " + r.seed + " (mulberry32). Draws: " + r.total + ". Running mean at n=" + r.total + ": " + fmt(r.finalMean) + ". True mean: " + fmt(r.trueMean) + ". Last running means: " + r.running.slice(-5).map(function (d) { return "n=" + d.n + ": " + fmt(d.mean); }).join("; ") + ".";
        } else {
          var n = parseInt(root.querySelector(".samp-n").value, 10) || 10, count = parseInt(root.querySelector(".samp-count").value, 10) || 500;
          var c = runCLT({ dist: dist, p: p, n: n, count: count });
          var h = c.histogram, maxC = Math.max.apply(null, h.counts);
          if (canvas && canvas.getContext) { var ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height; ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#06c"; h.counts.forEach(function (ct, i) { var bh = ct / maxC * (H - 16); ctx.fillRect(i * (W / h.counts.length) + 1, H - 8 - bh, W / h.counts.length - 2, bh); }); }
          out.textContent = "Seed " + c.seed + " (mulberry32). " + count + " sample means, n=" + n + ". Empirical mean " + fmt(c.empiricalMean) + ", theoretical mean " + fmt(c.theoreticalMean) + ". Empirical sd " + fmt(c.empiricalSd) + ", theoretical sd (sigma/sqrt(n)) " + fmt(c.theoreticalSd) + ". Bin counts: " + h.counts.join(", ") + ".";
        }
      } catch (e) { out.textContent = e.message; }
    }
    root.querySelector(".samp-run").addEventListener("click", function (ev) { ev.preventDefault(); run(); });
    distSel.addEventListener("change", run); run();
  }
  document.addEventListener("DOMContentLoaded", function () { document.querySelectorAll("[data-sampling-simulator]").forEach(init); });
})(typeof window !== "undefined" ? window : globalThis);
