/* MLWiki model playground.
 * Dependency-free. One frame (canvas + controls + readouts) and one
 * mode per model family: ridge, knn, tree, kmeans, dbscan, pca.
 * The maths core is exported when this file is loaded in Node so the
 * published calculations can be checked against reference values.
 */
(function (global) {
  "use strict";

  /* ---------- deterministic PRNG (mulberry32) ---------- */
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gauss(rng) {
    var u = 0, v = 0;
    while (u === 0) u = rng();
    while (v === 0) v = rng();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  /* ---------- datasets (fixed seeds, [0,10]x[0,10] unless noted) ---------- */
  function datasetBlobs(seed) {
    var rng = mulberry32(seed), pts = [], i;
    for (i = 0; i < 24; i++) pts.push({ x: 3 + 1.1 * gauss(rng), y: 3 + 1.1 * gauss(rng), c: 0 });
    for (i = 0; i < 24; i++) pts.push({ x: 7 + 1.1 * gauss(rng), y: 7 + 1.1 * gauss(rng), c: 1 });
    return pts;
  }

  function datasetOverlap(seed) {
    var rng = mulberry32(seed), pts = [], i;
    for (i = 0; i < 26; i++) pts.push({ x: 4 + 1.5 * gauss(rng), y: 4.5 + 1.5 * gauss(rng), c: 0 });
    for (i = 0; i < 26; i++) pts.push({ x: 6 + 1.5 * gauss(rng), y: 5.5 + 1.5 * gauss(rng), c: 1 });
    return pts;
  }

  function datasetMoons(seed) {
    var rng = mulberry32(seed), pts = [], i, t, x, y;
    for (i = 0; i < 26; i++) {
      t = Math.PI * rng();
      x = 3.2 + 2.6 * Math.cos(t); y = 6.4 - 2.6 * Math.sin(t);
      pts.push({ x: x + 0.25 * gauss(rng), y: y + 0.25 * gauss(rng), c: 0 });
    }
    for (i = 0; i < 26; i++) {
      t = Math.PI * rng();
      x = 6.8 + 2.6 * Math.cos(t); y = 3.6 + 2.6 * Math.sin(t);
      pts.push({ x: x + 0.25 * gauss(rng), y: y + 0.25 * gauss(rng), c: 1 });
    }
    return pts;
  }

  function datasetClusters(seed) {
    var rng = mulberry32(seed), centers = [[2.5, 2.5], [7.5, 3], [5, 7.5], [8.5, 8]], pts = [], i, j;
    for (i = 0; i < centers.length; i++)
      for (j = 0; j < 14; j++)
        pts.push({ x: centers[i][0] + 0.8 * gauss(rng), y: centers[i][1] + 0.8 * gauss(rng) });
    return pts;
  }

  function datasetDensity(seed) {
    var pts = datasetMoons(seed).map(function (p) { return { x: p.x, y: p.y }; });
    var rng = mulberry32(seed + 7), i;
    for (i = 0; i < 10; i++) pts.push({ x: 10 * rng(), y: 10 * rng() });
    return pts;
  }

  function datasetLine(seed) {
    var rng = mulberry32(seed), pts = [], i, x;
    for (i = 0; i < 22; i++) {
      x = 0.5 + 9 * rng();
      pts.push({ x: x, y: 2 + 1.2 * x + 1.1 * gauss(rng) });
    }
    return pts;
  }

  function datasetCloud(seed) {
    var rng = mulberry32(seed), pts = [], i, a, b;
    for (i = 0; i < 30; i++) {
      a = gauss(rng) * 2.2; b = gauss(rng) * 0.7;
      pts.push({ x: 5 + a * 0.8 - b * 0.6, y: 5 + a * 0.6 + b * 0.8 });
    }
    return pts;
  }

  /* ---------- ridge / OLS (1D, intercept not penalized) ---------- */
  function fitRidge(points, lambda) {
    var n = points.length, mx = 0, my = 0, i, sxx = 0, sxy = 0;
    for (i = 0; i < n; i++) { mx += points[i].x; my += points[i].y; }
    mx /= n; my /= n;
    for (i = 0; i < n; i++) {
      sxx += (points[i].x - mx) * (points[i].x - mx);
      sxy += (points[i].x - mx) * (points[i].y - my);
    }
    var b = sxy / (sxx + lambda);
    var a = my - b * mx;
    var sse = 0, sst = 0;
    for (i = 0; i < n; i++) {
      var r = points[i].y - (a + b * points[i].x);
      sse += r * r; sst += (points[i].y - my) * (points[i].y - my);
    }
    return { a: a, b: b, sse: sse, r2: sst > 0 ? 1 - sse / sst : 0 };
  }

  /* ---------- k-NN ---------- */
  function dist2(p, q) {
    var dx = p.x - q.x, dy = p.y - q.y;
    return dx * dx + dy * dy;
  }

  function knnPredict(train, query, k, excludeIndex) {
    var scored = [];
    for (var i = 0; i < train.length; i++) {
      if (i === excludeIndex) continue;
      scored.push({ i: i, d: dist2(train[i], query) });
    }
    scored.sort(function (p, q) { return (p.d - q.d) || (p.i - q.i); });
    var votes = {}, best = null, bestVotes = -1, neighbours = [];
    for (var j = 0; j < Math.min(k, scored.length); j++) {
      var c = train[scored[j].i].c;
      neighbours.push(scored[j].i);
      votes[c] = (votes[c] || 0) + 1;
      if (votes[c] > bestVotes) { bestVotes = votes[c]; best = c; }
    }
    return { prediction: best, neighbours: neighbours };
  }

  function knnLooAccuracy(train, k) {
    var correct = 0;
    for (var i = 0; i < train.length; i++) {
      if (knnPredict(train, train[i], k, i).prediction === train[i].c) correct++;
    }
    return correct / train.length;
  }

  /* ---------- decision tree (greedy, Gini, axis-aligned) ---------- */
  function gini(counts, n) {
    var s = 0;
    for (var c in counts) { var p = counts[c] / n; s += p * p; }
    return 1 - s;
  }

  function classCounts(points) {
    var counts = {};
    points.forEach(function (p) { counts[p.c] = (counts[p.c] || 0) + 1; });
    return counts;
  }

  function majorityClass(points) {
    var counts = classCounts(points), best = null, bestN = -1;
    Object.keys(counts).sort().forEach(function (c) {
      if (counts[c] > bestN) { bestN = counts[c]; best = Number(c); }
    });
    return best;
  }

  function buildTree(points, maxDepth) {
    function node(pts, depth) {
      var counts = classCounts(pts);
      var out = { prediction: majorityClass(pts), counts: counts, n: pts.length, leaf: true };
      if (depth >= maxDepth || pts.length < 2 || Object.keys(counts).length === 1) return out;
      var base = gini(counts, pts.length), bestGain = 1e-12, best = null;
      ["x", "y"].forEach(function (f) {
        var vals = pts.map(function (p) { return p[f]; }).sort(function (a, b) { return a - b; });
        for (var i = 0; i + 1 < vals.length; i++) {
          if (vals[i] === vals[i + 1]) continue;
          var t = (vals[i] + vals[i + 1]) / 2;
          var left = [], right = [];
          pts.forEach(function (p) { (p[f] <= t ? left : right).push(p); });
          if (!left.length || !right.length) continue;
          var gain = base
            - (left.length / pts.length) * gini(classCounts(left), left.length)
            - (right.length / pts.length) * gini(classCounts(right), right.length);
          if (gain > bestGain) { bestGain = gain; best = { feature: f, threshold: t, left: left, right: right }; }
        }
      });
      if (!best) return out;
      out.leaf = false;
      out.feature = best.feature;
      out.threshold = best.threshold;
      out.left = node(best.left, depth + 1);
      out.right = node(best.right, depth + 1);
      return out;
    }
    return node(points, 0);
  }

  function treePredict(tree, p) {
    var n = tree;
    while (!n.leaf) n = (p[n.feature] <= n.threshold) ? n.left : n.right;
    return n.prediction;
  }

  function treeLeaves(tree) {
    if (tree.leaf) return 1;
    return treeLeaves(tree.left) + treeLeaves(tree.right);
  }

  function treeAccuracy(tree, points) {
    var ok = 0;
    points.forEach(function (p) { if (treePredict(tree, p) === p.c) ok++; });
    return ok / points.length;
  }

  /* leaf regions for drawing: walk the tree with bounds */
  function treeRegions(tree, bounds) {
    if (tree.leaf) return [{ bounds: bounds, prediction: tree.prediction }];
    var b1 = { x0: bounds.x0, x1: bounds.x1, y0: bounds.y0, y1: bounds.y1 };
    var b2 = { x0: bounds.x0, x1: bounds.x1, y0: bounds.y0, y1: bounds.y1 };
    if (tree.feature === "x") { b1.x1 = tree.threshold; b2.x0 = tree.threshold; }
    else { b1.y1 = tree.threshold; b2.y0 = tree.threshold; }
    return treeRegions(tree.left, b1).concat(treeRegions(tree.right, b2));
  }

  function treeRules(tree, prefix) {
    prefix = prefix || "";
    if (tree.leaf) return [prefix + " -> class " + tree.prediction + " (" + tree.n + " points)"];
    var cond = tree.feature + " <= " + tree.threshold.toFixed(2);
    return treeRules(tree.left, prefix + cond + "; ")
      .concat(treeRules(tree.right, prefix + tree.feature + " > " + tree.threshold.toFixed(2) + "; "));
  }

  /* ---------- k-means / mini-batch k-means ---------- */
  function shuffledIndices(n, seed) {
    var rng = mulberry32(seed), idx = [], i, j, t;
    for (i = 0; i < n; i++) idx.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(rng() * (i + 1)); t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    return idx;
  }

  function nearestCentroid(centroids, p) {
    var best = 0, bestD = Infinity;
    centroids.forEach(function (c, i) {
      var d = dist2(c, p);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  function kmeansInit(points, k, seed) {
    var order = shuffledIndices(points.length, seed);
    var centroids = [];
    for (var i = 0; i < k; i++) centroids.push({ x: points[order[i]].x, y: points[order[i]].y });
    return {
      centroids: centroids,
      counts: centroids.map(function () { return 0; }),
      order: shuffledIndices(points.length, seed + 1),
      cursor: 0,
      iterations: 0
    };
  }

  function kmeansInertia(points, centroids) {
    var s = 0;
    points.forEach(function (p) { s += dist2(centroids[nearestCentroid(centroids, p)], p); });
    return s;
  }

  function kmeansAssignments(points, centroids) {
    return points.map(function (p) { return nearestCentroid(centroids, p); });
  }

  /* one step: batchSize >= points.length means a full Lloyd iteration */
  function kmeansStep(points, state, batchSize) {
    var n = points.length, i, j;
    if (batchSize >= n) {
      var sums = state.centroids.map(function () { return { x: 0, y: 0, n: 0 }; });
      points.forEach(function (p) {
        var c = nearestCentroid(state.centroids, p);
        sums[c].x += p.x; sums[c].y += p.y; sums[c].n++;
      });
      state.centroids = state.centroids.map(function (c, ci) {
        return sums[ci].n ? { x: sums[ci].x / sums[ci].n, y: sums[ci].y / sums[ci].n } : c;
      });
      state.iterations++;
      return state;
    }
    for (i = 0; i < batchSize; i++) {
      var p = points[state.order[state.cursor % n]];
      state.cursor++;
      j = nearestCentroid(state.centroids, p);
      state.counts[j]++;
      var eta = 1 / state.counts[j];
      state.centroids[j] = {
        x: (1 - eta) * state.centroids[j].x + eta * p.x,
        y: (1 - eta) * state.centroids[j].y + eta * p.y
      };
    }
    state.iterations++;
    return state;
  }

  /* ---------- DBSCAN ---------- */
  function dbscan(points, eps, minPts) {
    var n = points.length, labels = new Array(n).fill(null), types = new Array(n).fill("noise");
    var neighbours = [];
    var i, j;
    for (i = 0; i < n; i++) {
      neighbours.push([]);
      for (j = 0; j < n; j++) {
        if (Math.sqrt(dist2(points[i], points[j])) <= eps) neighbours[i].push(j);
      }
      if (neighbours[i].length >= minPts) types[i] = "core";
    }
    var cluster = 0;
    for (i = 0; i < n; i++) {
      if (labels[i] !== null || types[i] !== "core") continue;
      var stack = [i];
      labels[i] = cluster;
      while (stack.length) {
        var cur = stack.pop();
        neighbours[cur].forEach(function (m) {
          if (labels[m] === null) {
            labels[m] = cluster;
            if (types[m] === "core") stack.push(m);
          }
        });
      }
      cluster++;
    }
    for (i = 0; i < n; i++) {
      if (labels[i] === null) labels[i] = -1;
      else if (types[i] !== "core") types[i] = "border";
    }
    return { labels: labels, types: types, clusters: cluster };
  }

  /* ---------- PCA (2D) ---------- */
  function pca(points) {
    var n = points.length, mx = 0, my = 0, i;
    points.forEach(function (p) { mx += p.x; my += p.y; });
    mx /= n; my /= n;
    var sxx = 0, syy = 0, sxy = 0;
    points.forEach(function (p) {
      sxx += (p.x - mx) * (p.x - mx);
      syy += (p.y - my) * (p.y - my);
      sxy += (p.x - mx) * (p.y - my);
    });
    sxx /= n; syy /= n; sxy /= n;
    var trace = sxx + syy, det = sxx * syy - sxy * sxy;
    var disc = Math.sqrt(Math.max(0, trace * trace / 4 - det));
    var l1 = trace / 2 + disc, l2 = trace / 2 - disc;
    var v1;
    if (Math.abs(sxy) > 1e-12) v1 = norm2({ x: l1 - syy, y: sxy });
    else v1 = sxx >= syy ? { x: 1, y: 0 } : { x: 0, y: 1 };
    var v2 = { x: -v1.y, y: v1.x };
    return {
      mean: { x: mx, y: my },
      cov: { sxx: sxx, syy: syy, sxy: sxy },
      eigenvalues: [l1, l2],
      pc1: v1, pc2: v2,
      explained: [l1 / (l1 + l2), l2 / (l1 + l2)]
    };
  }

  function norm2(v) {
    var l = Math.sqrt(v.x * v.x + v.y * v.y) || 1;
    return { x: v.x / l, y: v.y / l };
  }

  var Core = {
    mulberry32: mulberry32,
    datasets: {
      blobs: datasetBlobs, overlap: datasetOverlap, moons: datasetMoons,
      clusters: datasetClusters, density: datasetDensity,
      line: datasetLine, cloud: datasetCloud
    },
    fitRidge: fitRidge,
    knnPredict: knnPredict, knnLooAccuracy: knnLooAccuracy,
    buildTree: buildTree, treePredict: treePredict, treeLeaves: treeLeaves,
    treeAccuracy: treeAccuracy, treeRegions: treeRegions, treeRules: treeRules,
    kmeansInit: kmeansInit, kmeansStep: kmeansStep,
    kmeansInertia: kmeansInertia, kmeansAssignments: kmeansAssignments,
    dbscan: dbscan,
    pca: pca
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Core;
  global.ModelPlayground = Core;

  /* ================= UI ================= */
  if (typeof document === "undefined") return;

  var CLASS_COLORS = ["#2563eb", "#dc2626", "#059669", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#65a30d"];

  function fmt(x, d) { return Number(x).toFixed(d === undefined ? 3 : d); }

  function initSection(section) {
    var cfg = JSON.parse(section.getAttribute("data-config") || "{}");
    var mode = cfg.mode;
    var canvas = section.querySelector(".mp-canvas");
    var controls = section.querySelector(".mp-controls");
    var output = section.querySelector(".mp-output");
    if (!canvas || !controls || !output) return;
    var ctx = canvas.getContext("2d");
    var W = canvas.width, H = canvas.height;
    var seed = 42;

    function slider(label, min, max, step, value, oninput, format) {
      var wrap = document.createElement("label");
      wrap.className = "mp-field";
      var span = document.createElement("span");
      span.textContent = label + ": ";
      var val = document.createElement("strong");
      val.textContent = format ? format(value) : value;
      var input = document.createElement("input");
      input.type = "range"; input.min = min; input.max = max; input.step = step; input.value = value;
      input.addEventListener("input", function () {
        val.textContent = format ? format(Number(input.value)) : input.value;
        oninput(Number(input.value));
      });
      span.appendChild(val);
      wrap.appendChild(span); wrap.appendChild(input);
      controls.appendChild(wrap);
      return input;
    }

    function button(label, onclick) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "mp-button"; b.textContent = label;
      b.addEventListener("click", onclick);
      controls.appendChild(b);
      return b;
    }

    function selectPreset(label, names, onchange) {
      var wrap = document.createElement("label");
      wrap.className = "mp-field";
      var span = document.createElement("span"); span.textContent = label + ": ";
      var sel = document.createElement("select");
      names.forEach(function (nm) {
        var o = document.createElement("option"); o.value = nm; o.textContent = nm; sel.appendChild(o);
      });
      sel.addEventListener("change", function () { onchange(sel.value); });
      wrap.appendChild(span); wrap.appendChild(sel);
      controls.appendChild(wrap);
      return sel;
    }

    function toPx(p, xr, yr) {
      return [
        (p.x - xr[0]) / (xr[1] - xr[0]) * W,
        H - (p.y - yr[0]) / (yr[1] - yr[0]) * H
      ];
    }

    function drawPoints(pts, xr, yr, colorFn, radius) {
      pts.forEach(function (p, i) {
        var xy = toPx(p, xr, yr);
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], radius || 4, 0, 2 * Math.PI);
        ctx.fillStyle = colorFn(p, i);
        ctx.fill();
      });
    }

    function frame(xr, yr) {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#ccc"; ctx.lineWidth = 1;
      ctx.strokeRect(0.5, 0.5, W - 1, H - 1);
    }

    var XR = [0, 10], YR = [0, 10];

    /* ----- ridge ----- */
    if (mode === "ridge") {
      var pts = Core.datasets.line(seed);
      var lambda = 0;
      slider("lambda", 0, 3, 0.05, 0, function (v) {
        lambda = Math.pow(10, v) - 1; draw();
      }, function (v) { return fmt(Math.pow(10, v) - 1, 2); });
      button("Reset data", function () { pts = Core.datasets.line(seed); draw(); });
      var YRR = [0, 18];
      function draw() {
        frame(XR, YRR);
        var fit = Core.fitRidge(pts, lambda);
        ctx.beginPath();
        var p0 = toPx({ x: 0, y: fit.a }, XR, YRR), p1 = toPx({ x: 10, y: fit.a + 10 * fit.b }, XR, YRR);
        ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
        ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2; ctx.stroke();
        drawPoints(pts, XR, YRR, function () { return "#2563eb"; });
        output.innerHTML = "y = " + fmt(fit.a, 3) + " + " + fmt(fit.b, 3) + " x" +
          " &nbsp; SSE = " + fmt(fit.sse, 2) + " &nbsp; R² = " + fmt(fit.r2, 3) +
          " &nbsp; lambda = " + fmt(lambda, 2) + "<br>Click the picture to add a point.";
      }
      canvas.addEventListener("click", function (ev) {
        var r = canvas.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width * 10;
        var y = (1 - (ev.clientY - r.top) / r.height) * 18;
        pts.push({ x: x, y: y });
        draw();
      });
      draw();
    }

    /* ----- knn ----- */
    if (mode === "knn") {
      var data = Core.datasets.blobs(seed);
      var k = 5, query = { x: 5, y: 5 };
      selectPreset("Data", ["blobs", "overlap", "moons"], function (nm) {
        data = Core.datasets[nm](seed); draw();
      });
      slider("k", 1, 15, 2, 5, function (v) { k = v; draw(); }, function (v) { return v; });
      function draw() {
        frame(XR, YR);
        var step = 0.25, gx, gy;
        for (gx = 0; gx <= 10; gx += step) {
          for (gy = 0; gy <= 10; gy += step) {
            var pred = Core.knnPredict(data, { x: gx, y: gy }, k, -1).prediction;
            var xy = toPx({ x: gx, y: gy }, XR, YR);
            ctx.fillStyle = pred === 0 ? "rgba(37,99,235,0.10)" : "rgba(220,38,38,0.10)";
            ctx.fillRect(xy[0] - W / 10 * step / 2, xy[1] - H / 10 * step / 2, W / 10 * step + 1, H / 10 * step + 1);
          }
        }
        var res = Core.knnPredict(data, query, k, -1);
        res.neighbours.forEach(function (i) {
          var xy = toPx(data[i], XR, YR);
          ctx.beginPath(); ctx.arc(xy[0], xy[1], 8, 0, 2 * Math.PI);
          ctx.strokeStyle = "#111"; ctx.lineWidth = 1.5; ctx.stroke();
        });
        drawPoints(data, XR, YR, function (p) { return CLASS_COLORS[p.c]; });
        var q = toPx(query, XR, YR);
        ctx.beginPath(); ctx.arc(q[0], q[1], 6, 0, 2 * Math.PI);
        ctx.fillStyle = "#111"; ctx.fill();
        ctx.beginPath(); ctx.arc(q[0], q[1], 3, 0, 2 * Math.PI);
        ctx.fillStyle = "#fff"; ctx.fill();
        output.innerHTML = "Query point: predicted class " + res.prediction +
          " (" + res.neighbours.length + " neighbours shown circled)" +
          " &nbsp; leave-one-out accuracy for k = " + k + ": " + fmt(Core.knnLooAccuracy(data, k), 3) +
          "<br>Click the picture to move the query point.";
      }
      canvas.addEventListener("click", function (ev) {
        var r = canvas.getBoundingClientRect();
        query = {
          x: (ev.clientX - r.left) / r.width * 10,
          y: (1 - (ev.clientY - r.top) / r.height) * 10
        };
        draw();
      });
      draw();
    }

    /* ----- tree ----- */
    if (mode === "tree") {
      var tdata = Core.datasets.blobs(seed);
      var depth = 2;
      selectPreset("Data", ["blobs", "overlap", "moons"], function (nm) {
        tdata = Core.datasets[nm](seed); tdraw();
      });
      slider("max depth", 1, 6, 1, 2, function (v) { depth = v; tdraw(); }, function (v) { return v; });
      function tdraw() {
        frame(XR, YR);
        var tree = Core.buildTree(tdata, depth);
        Core.treeRegions(tree, { x0: 0, x1: 10, y0: 0, y1: 10 }).forEach(function (reg) {
          var a = toPx({ x: reg.bounds.x0, y: reg.bounds.y1 }, XR, YR);
          var b = toPx({ x: reg.bounds.x1, y: reg.bounds.y0 }, XR, YR);
          ctx.fillStyle = reg.prediction === 0 ? "rgba(37,99,235,0.13)" : "rgba(220,38,38,0.13)";
          ctx.fillRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
          ctx.strokeStyle = "rgba(0,0,0,0.25)";
          ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
        });
        drawPoints(tdata, XR, YR, function (p) { return CLASS_COLORS[p.c]; });
        var rules = Core.treeRules(tree).map(function (s) {
          return s.replace(/</g, "&lt;");
        }).join("<br>");
        output.innerHTML = "Leaves: " + Core.treeLeaves(tree) +
          " &nbsp; training accuracy: " + fmt(Core.treeAccuracy(tree, tdata), 3) +
          "<br>" + rules;
      }
      tdraw();
    }

    /* ----- kmeans ----- */
    if (mode === "kmeans") {
      var kdata = Core.datasets.clusters(seed);
      var kk = 3, batch = kdata.length, state = Core.kmeansInit(kdata, kk, seed);
      slider("k", 2, 5, 1, 3, function (v) {
        kk = v; state = Core.kmeansInit(kdata, kk, seed); kdraw();
      }, function (v) { return v; });
      slider("batch size", 1, kdata.length, 1, kdata.length, function (v) {
        batch = v;
      }, function (v) { return v >= kdata.length ? "all (Lloyd)" : v; });
      button("Step", function () { Core.kmeansStep(kdata, state, batch); kdraw(); });
      button("Run 10 steps", function () {
        for (var i = 0; i < 10; i++) Core.kmeansStep(kdata, state, batch);
        kdraw();
      });
      button("Reset", function () { state = Core.kmeansInit(kdata, kk, seed); kdraw(); });
      function kdraw() {
        frame(XR, YR);
        var assign = Core.kmeansAssignments(kdata, state.centroids);
        drawPoints(kdata, XR, YR, function (p, i) { return CLASS_COLORS[assign[i] % CLASS_COLORS.length]; });
        state.centroids.forEach(function (c, i) {
          var xy = toPx(c, XR, YR);
          ctx.strokeStyle = "#111"; ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(xy[0] - 7, xy[1] - 7); ctx.lineTo(xy[0] + 7, xy[1] + 7);
          ctx.moveTo(xy[0] + 7, xy[1] - 7); ctx.lineTo(xy[0] - 7, xy[1] + 7);
          ctx.stroke();
          ctx.lineWidth = 1;
        });
        output.innerHTML = "Iterations: " + state.iterations +
          " &nbsp; inertia (sum of squared distances to the centroid): " +
          fmt(Core.kmeansInertia(kdata, state.centroids), 2) +
          "<br>Batch size = all is one Lloyd iteration. A small batch is the mini-batch update with eta = 1/v.";
      }
      kdraw();
    }

    /* ----- dbscan ----- */
    if (mode === "dbscan") {
      var ddata = Core.datasets.density(seed);
      var eps = 1.0, minPts = 5;
      slider("epsilon", 0.3, 2.5, 0.1, 1.0, function (v) { eps = v; ddraw(); }, function (v) { return fmt(v, 1); });
      slider("min_pts", 2, 12, 1, 5, function (v) { minPts = v; ddraw(); }, function (v) { return v; });
      function ddraw() {
        frame(XR, YR);
        var res = Core.dbscan(ddata, eps, minPts);
        ddata.forEach(function (p, i) {
          var xy = toPx(p, XR, YR);
          var lab = res.labels[i];
          ctx.beginPath();
          ctx.arc(xy[0], xy[1], res.types[i] === "core" ? 5 : 4, 0, 2 * Math.PI);
          if (lab < 0) { ctx.fillStyle = "#9ca3af"; ctx.fill(); return; }
          ctx.fillStyle = CLASS_COLORS[lab % CLASS_COLORS.length];
          ctx.fill();
          if (res.types[i] === "border") {
            ctx.beginPath(); ctx.arc(xy[0], xy[1], 7, 0, 2 * Math.PI);
            ctx.strokeStyle = "#111"; ctx.lineWidth = 1; ctx.stroke();
          }
        });
        var noise = res.labels.filter(function (l) { return l < 0; }).length;
        output.innerHTML = "Clusters: " + res.clusters + " &nbsp; noise points: " + noise +
          "<br>Filled = core points, ringed = border points, grey = noise.";
      }
      ddraw();
    }

    /* ----- pca ----- */
    if (mode === "pca") {
      var pdata = Core.datasets.cloud(seed);
      var showProj = false;
      button("Show projections on PC1", function () { showProj = !showProj; pdraw(); });
      button("New data", function () { seed += 1; pdata = Core.datasets.cloud(seed); pdraw(); });
      function pdraw() {
        frame(XR, YR);
        var res = Core.pca(pdata);
        var m = res.mean;
        [1, 2].forEach(function (which) {
          var v = which === 1 ? res.pc1 : res.pc2;
          var len = 2 * Math.sqrt(res.eigenvalues[which - 1]);
          var a = toPx({ x: m.x - v.x * len, y: m.y - v.y * len }, XR, YR);
          var b = toPx({ x: m.x + v.x * len, y: m.y + v.y * len }, XR, YR);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
          ctx.strokeStyle = which === 1 ? "#dc2626" : "#2563eb";
          ctx.lineWidth = which === 1 ? 2.5 : 1.5;
          ctx.stroke(); ctx.lineWidth = 1;
        });
        if (showProj) {
          ctx.strokeStyle = "rgba(0,0,0,0.3)";
          pdata.forEach(function (p) {
            var t = (p.x - m.x) * res.pc1.x + (p.y - m.y) * res.pc1.y;
            var proj = { x: m.x + t * res.pc1.x, y: m.y + t * res.pc1.y };
            var a = toPx(p, XR, YR), b = toPx(proj, XR, YR);
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          });
        }
        drawPoints(pdata, XR, YR, function () { return "#374151"; }, 3.5);
        output.innerHTML = "PC1 explains " + fmt(100 * res.explained[0], 1) + "% of the variance, PC2 " +
          fmt(100 * res.explained[1], 1) + "%" +
          " &nbsp; eigenvalues: " + fmt(res.eigenvalues[0], 3) + ", " + fmt(res.eigenvalues[1], 3) +
          "<br>Line length is 2 sqrt(eigenvalue). Red = PC1, blue = PC2.";
      }
      pdraw();
    }
  }

  function boot() {
    var sections = document.querySelectorAll("[data-model-playground]");
    for (var i = 0; i < sections.length; i++) initSection(sections[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(typeof window !== "undefined" ? window : globalThis);
