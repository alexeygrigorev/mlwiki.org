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

  /* ---------- shared: standardization (population std) ---------- */
  function standardize(points) {
    var n = points.length, mx = 0, my = 0, i;
    points.forEach(function (p) { mx += p.x; my += p.y; });
    mx /= n; my /= n;
    var sx = 0, sy = 0;
    points.forEach(function (p) { sx += (p.x - mx) * (p.x - mx); sy += (p.y - my) * (p.y - my); });
    sx = Math.sqrt(sx / n) || 1; sy = Math.sqrt(sy / n) || 1;
    return {
      mean: { x: mx, y: my }, std: { x: sx, y: sy },
      scaled: points.map(function (p) {
        return { x: (p.x - mx) / sx, y: (p.y - my) / sy, c: p.c };
      })
    };
  }

  function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }

  /* ---------- logistic regression (full-batch GD on log-loss) ---------- */
  function logisticTrain(points, lr, steps) {
    var st = standardize(points), data = st.scaled, n = data.length;
    var w = [0, 0], b = 0, i, s;
    function lossAndGrad() {
      var gw = [0, 0], gb = 0, loss = 0;
      data.forEach(function (p) {
        var z = w[0] * p.x + w[1] * p.y + b;
        var pr = sigmoid(z);
        loss += -(p.c * Math.log(Math.max(pr, 1e-12)) + (1 - p.c) * Math.log(Math.max(1 - pr, 1e-12)));
        gw[0] += (pr - p.c) * p.x; gw[1] += (pr - p.c) * p.y; gb += (pr - p.c);
      });
      return { loss: loss / n, gw: [gw[0] / n, gw[1] / n], gb: gb / n };
    }
    var cur = lossAndGrad();
    for (s = 0; s < steps; s++) {
      w[0] -= lr * cur.gw[0]; w[1] -= lr * cur.gw[1]; b -= lr * cur.gb;
      cur = lossAndGrad();
    }
    var correct = 0;
    data.forEach(function (p) {
      var pred = sigmoid(w[0] * p.x + w[1] * p.y + b) >= 0.5 ? 1 : 0;
      if (pred === p.c) correct++;
    });
    /* back to original coordinates */
    var wo = [w[0] / st.std.x, w[1] / st.std.y];
    var bo = b - w[0] * st.mean.x / st.std.x - w[1] * st.mean.y / st.std.y;
    return {
      wStd: w, bStd: b, w: wo, b: bo, loss: cur.loss,
      accuracy: correct / n, steps: steps
    };
  }

  /* ---------- SVM by Pegasos (bias as a constant feature) ---------- */
  function pegasos(points, lambda, epochs) {
    var st = standardize(points), data = st.scaled, n = data.length;
    var w = [0, 0, 0], t = 0, e, i;
    var bound = 1 / Math.sqrt(lambda);
    for (e = 0; e < epochs; e++) {
      for (i = 0; i < n; i++) {
        t++;
        var p = data[i], y = p.c === 1 ? 1 : -1;
        var eta = 1 / (lambda * t);
        var score = w[0] * p.x + w[1] * p.y + w[2];
        var shrink = 1 - eta * lambda;
        if (y * score < 1) {
          w[0] = shrink * w[0] + eta * y * p.x;
          w[1] = shrink * w[1] + eta * y * p.y;
          w[2] = shrink * w[2] + eta * y;
        } else {
          w[0] *= shrink; w[1] *= shrink; w[2] *= shrink;
        }
        var norm = Math.sqrt(w[0] * w[0] + w[1] * w[1] + w[2] * w[2]);
        if (norm > bound) {
          var f = bound / norm;
          w[0] *= f; w[1] *= f; w[2] *= f;
        }
      }
    }
    var wNorm = Math.sqrt(w[0] * w[0] + w[1] * w[1]);
    var violations = 0, correct = 0;
    data.forEach(function (p) {
      var y = p.c === 1 ? 1 : -1;
      var s = w[0] * p.x + w[1] * p.y + w[2];
      if (y * s < 1) violations++;
      if ((s >= 0) === (y > 0)) correct++;
    });
    var wo = [w[0] / st.std.x, w[1] / st.std.y];
    var bo = w[2] - w[0] * st.mean.x / st.std.x - w[1] * st.mean.y / st.std.y;
    return {
      wStd: w, w: wo, b: bo,
      margin: wNorm > 0 ? 2 / wNorm : Infinity,
      violations: violations, accuracy: correct / n, epochs: epochs
    };
  }

  /* ---------- gradient descent on a quadratic ---------- */
  function descentPath(A, start, lr, steps) {
    var p = { x: start.x, y: start.y };
    var path = [{ x: p.x, y: p.y, f: quadF(A, p) }];
    for (var s = 0; s < steps; s++) {
      var gx = A[0][0] * p.x + A[0][1] * p.y;
      var gy = A[1][0] * p.x + A[1][1] * p.y;
      p = { x: p.x - lr * gx, y: p.y - lr * gy };
      path.push({ x: p.x, y: p.y, f: quadF(A, p) });
      if (Math.abs(p.x) > 1e8 || Math.abs(p.y) > 1e8) break;
    }
    return path;
  }

  function quadF(A, p) {
    return 0.5 * (A[0][0] * p.x * p.x + 2 * A[0][1] * p.x * p.y + A[1][1] * p.y * p.y);
  }

  /* ---------- small MLP on XOR (2-4-1, tanh + sigmoid) ---------- */
  function datasetXor(seed) {
    var rng = mulberry32(seed), pts = [], i;
    var corners = [
      { x: 2.5, y: 2.5, c: 0 }, { x: 7.5, y: 7.5, c: 0 },
      { x: 7.5, y: 2.5, c: 1 }, { x: 2.5, y: 7.5, c: 1 }
    ];
    corners.forEach(function (cn) {
      for (i = 0; i < 11; i++)
        pts.push({ x: cn.x + 0.9 * gauss(rng), y: cn.y + 0.9 * gauss(rng), c: cn.c });
    });
    return pts;
  }

  function mlpInit(seed) {
    var rng = mulberry32(seed), W1 = [], b1 = [], W2 = [], i, j;
    for (i = 0; i < 4; i++) {
      W1.push([rng() * 2 - 1, rng() * 2 - 1]);
      b1.push(rng() * 2 - 1);
    }
    for (j = 0; j < 4; j++) W2.push(rng() * 2 - 1);
    return { W1: W1, b1: b1, W2: W2, b2: rng() * 2 - 1 };
  }

  function mlpForward(net, p) {
    var h = [], i;
    for (i = 0; i < 4; i++) h.push(Math.tanh(net.W1[i][0] * p.x + net.W1[i][1] * p.y + net.b1[i]));
    var z = net.b2;
    for (i = 0; i < 4; i++) z += net.W2[i] * h[i];
    return { h: h, out: sigmoid(z) };
  }

  /* inputs must already be scaled to roughly [-1, 1] */
  function mlpTrain(data, net, lr, steps) {
    var n = data.length, s, i, j;
    function lossNow() {
      var L = 0;
      data.forEach(function (p) {
        var o = mlpForward(net, p).out;
        L += -(p.c * Math.log(Math.max(o, 1e-12)) + (1 - p.c) * Math.log(Math.max(1 - o, 1e-12)));
      });
      return L / n;
    }
    for (s = 0; s < steps; s++) {
      var gW1 = [[0, 0], [0, 0], [0, 0], [0, 0]], gb1 = [0, 0, 0, 0], gW2 = [0, 0, 0, 0], gb2 = 0;
      data.forEach(function (p) {
        var f = mlpForward(net, p);
        var dz = (f.out - p.c) / n;
        for (i = 0; i < 4; i++) {
          gW2[i] += dz * f.h[i];
          var dh = dz * net.W2[i] * (1 - f.h[i] * f.h[i]);
          gW1[i][0] += dh * p.x; gW1[i][1] += dh * p.y; gb1[i] += dh;
        }
        gb2 += dz;
      });
      for (i = 0; i < 4; i++) {
        net.W1[i][0] -= lr * gW1[i][0]; net.W1[i][1] -= lr * gW1[i][1];
        net.b1[i] -= lr * gb1[i]; net.W2[i] -= lr * gW2[i];
      }
      net.b2 -= lr * gb2;
    }
    var correct = 0;
    data.forEach(function (p) {
      if ((mlpForward(net, p).out >= 0.5 ? 1 : 0) === p.c) correct++;
    });
    return { net: net, loss: lossNow(), accuracy: correct / n };
  }

  /* ---------- agglomerative clustering ---------- */
  function agglomerative(points, linkage) {
    function pairDist(p, q) { return Math.sqrt(dist2(p, q)); }
    function clusterDist(A, B) {
      var vals = [];
      A.forEach(function (i) { B.forEach(function (j) { vals.push(pairDist(points[i], points[j])); }); });
      if (linkage === "single") return Math.min.apply(null, vals);
      if (linkage === "complete") return Math.max.apply(null, vals);
      return vals.reduce(function (a, b) { return a + b; }, 0) / vals.length;
    }
    var clusters = points.map(function (_, i) { return [i]; });
    var merges = [];
    while (clusters.length > 1) {
      var best = null, bi = -1, bj = -1, i, j;
      for (i = 0; i < clusters.length; i++) {
        for (j = i + 1; j < clusters.length; j++) {
          var d = clusterDist(clusters[i], clusters[j]);
          if (best === null || d < best - 1e-12) { best = d; bi = i; bj = j; }
        }
      }
      var merged = clusters[bi].concat(clusters[bj]);
      merges.push({ a: clusters[bi].slice(), b: clusters[bj].slice(), dist: best, size: merged.length });
      clusters.splice(bj, 1);
      clusters[bi] = merged;
    }
    return merges;
  }

  var Core = {
    mulberry32: mulberry32,
    datasets: {
      blobs: datasetBlobs, overlap: datasetOverlap, moons: datasetMoons,
      clusters: datasetClusters, density: datasetDensity,
      line: datasetLine, cloud: datasetCloud, xor: datasetXor
    },
    standardize: standardize,
    logisticTrain: logisticTrain,
    pegasos: pegasos,
    descentPath: descentPath, quadF: quadF,
    mlpInit: mlpInit, mlpForward: mlpForward, mlpTrain: mlpTrain,
    agglomerative: agglomerative,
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

    /* ----- logistic regression ----- */
    if (mode === "logistic") {
      var ldata = Core.datasets.blobs(seed);
      var llr = 0.5, lsteps = 0;
      selectPreset("Data", ["blobs", "overlap", "moons"], function (nm) {
        ldata = Core.datasets[nm](seed); lsteps = 0; ldraw();
      });
      slider("learning rate", 0.05, 1, 0.05, 0.5, function (v) { llr = v; ldraw(); }, function (v) { return fmt(v, 2); });
      button("Step 10", function () { lsteps += 10; ldraw(); });
      button("Run 200", function () { lsteps += 200; ldraw(); });
      button("Reset", function () { lsteps = 0; ldraw(); });
      function ldraw() {
        frame(XR, YR);
        var res = Core.logisticTrain(ldata, llr, lsteps);
        var gx, gy, step = 0.25;
        for (gx = 0; gx <= 10; gx += step) {
          for (gy = 0; gy <= 10; gy += step) {
            var z = res.w[0] * gx + res.w[1] * gy + res.b;
            var pr = 1 / (1 + Math.exp(-z));
            var xy = toPx({ x: gx, y: gy }, XR, YR);
            ctx.fillStyle = pr >= 0.5
              ? "rgba(220,38,38," + (0.05 + 0.25 * (pr - 0.5)) + ")"
              : "rgba(37,99,235," + (0.05 + 0.25 * (0.5 - pr)) + ")";
            ctx.fillRect(xy[0] - W / 10 * step / 2, xy[1] - H / 10 * step / 2, W / 10 * step + 1, H / 10 * step + 1);
          }
        }
        if (Math.abs(res.w[1]) > 1e-9 || Math.abs(res.w[0]) > 1e-9) {
          var yA = -(res.b + res.w[0] * 0) / (res.w[1] || 1e-9);
          var yB = -(res.b + res.w[0] * 10) / (res.w[1] || 1e-9);
          if (Math.abs(res.w[1]) < 1e-9) { yA = 0; yB = 10; }
          var a = toPx({ x: 0, y: Math.max(-2, Math.min(12, yA)) }, XR, YR);
          var b2 = toPx({ x: 10, y: Math.max(-2, Math.min(12, yB)) }, XR, YR);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]);
          ctx.strokeStyle = "#111"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
        }
        drawPoints(ldata, XR, YR, function (p) { return CLASS_COLORS[p.c]; });
        output.innerHTML = "Steps: " + lsteps +
          " &nbsp; log-loss: " + fmt(res.loss, 4) +
          " &nbsp; training accuracy: " + fmt(res.accuracy, 3) +
          "<br>Boundary: " + fmt(res.w[0], 3) + " x + " + fmt(res.w[1], 3) + " y + " + fmt(res.b, 3) + " = 0. On moons no line separates the classes, the loss stays high.";
      }
      ldraw();
    }

    /* ----- SVM (Pegasos) ----- */
    if (mode === "svm") {
      var sdata = Core.datasets.blobs(seed);
      var slam = 0.01, sepochs = 0;
      selectPreset("Data", ["blobs", "overlap"], function (nm) {
        sdata = Core.datasets[nm](seed); sepochs = 0; sdraw();
      });
      slider("lambda", -3, -1, 0.5, -2, function (v) { slam = Math.pow(10, v); sepochs = 0; sdraw(); }, function (v) { return fmt(Math.pow(10, v), 3); });
      button("1 epoch", function () { sepochs += 1; sdraw(); });
      button("20 epochs", function () { sepochs += 20; sdraw(); });
      button("Reset", function () { sepochs = 0; sdraw(); });
      function sline(res, val, dash) {
        if (Math.abs(res.w[1]) < 1e-9) return;
        var yA = (val - res.b) / res.w[1];
        var yB = (val - res.b - res.w[0] * 10) / res.w[1];
        var a = toPx({ x: 0, y: yA }, XR, YR), b = toPx({ x: 10, y: yB }, XR, YR);
        ctx.beginPath(); ctx.setLineDash(dash || []); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
        ctx.strokeStyle = "#111"; ctx.lineWidth = dash ? 1 : 2; ctx.stroke();
        ctx.setLineDash([]); ctx.lineWidth = 1;
      }
      function sdraw() {
        frame(XR, YR);
        var res = Core.pegasos(sdata, slam, Math.max(sepochs, 0));
        if (sepochs > 0) {
          ctx.fillStyle = "rgba(37,99,235,0.06)";
          ctx.fillRect(0, 0, W, H);
          sline(res, 1, [5, 4]); sline(res, -1, [5, 4]); sline(res, 0, null);
        }
        drawPoints(sdata, XR, YR, function (p) { return CLASS_COLORS[p.c]; });
        if (sepochs > 0) {
          sdata.forEach(function (p) {
            var y = p.c === 1 ? 1 : -1;
            var s = res.w[0] * p.x + res.w[1] * p.y + res.b;
            if (y * s < 1) {
              var xy = toPx(p, XR, YR);
              ctx.beginPath(); ctx.arc(xy[0], xy[1], 8, 0, 2 * Math.PI);
              ctx.strokeStyle = "#111"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.lineWidth = 1;
            }
          });
        }
        output.innerHTML = "Epochs: " + sepochs +
          " &nbsp; margin 2/||w|| (standardized units): " + (isFinite(res.margin) ? fmt(res.margin, 3) : "—") +
          " &nbsp; points inside the margin or wrong: " + res.violations +
          " &nbsp; accuracy: " + fmt(res.accuracy, 3) +
          "<br>Dashed lines: w·x + b = ±1. Circled points violate the margin.";
      }
      sdraw();
    }

    /* ----- gradient descent on a quadratic ----- */
    if (mode === "descent") {
      var A = [[3, 1], [1, 2]];
      var DXR = [-5, 5], DYR = [-5, 5];
      var start = { x: 4.2, y: 3.4 }, dlr = 0.3, dsteps = 0;
      slider("step size", 0.05, 0.7, 0.05, 0.3, function (v) { dlr = v; ddraw(); }, function (v) { return fmt(v, 2); });
      button("Step", function () { dsteps += 1; ddraw(); });
      button("Run 10", function () { dsteps += 10; ddraw(); });
      button("Reset", function () { dsteps = 0; ddraw(); });
      var lamMax = (5 + Math.sqrt(5)) / 2;
      function ddraw() {
        frame(DXR, DYR);
        /* contours of f = 0.5 p'Ap: ellipses from the eigendecomposition */
        var tr = A[0][0] + A[1][1], det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
        var disc = Math.sqrt(Math.max(0, tr * tr / 4 - det));
        var l1 = tr / 2 + disc, l2 = tr / 2 - disc;
        var v1 = Math.abs(A[0][1]) > 1e-12
          ? (function () { var x = l1 - A[1][1], y = A[0][1], n = Math.sqrt(x * x + y * y); return { x: x / n, y: y / n }; })()
          : { x: 1, y: 0 };
        var v2 = { x: -v1.y, y: v1.x };
        [0.4, 1.2, 2.6, 4.6, 7.4, 11, 16].forEach(function (c) {
          ctx.beginPath();
          for (var t = 0; t <= 64; t++) {
            var ang = 2 * Math.PI * t / 64;
            var r = Math.sqrt(2 * c);
            var pt = {
              x: r * (Math.cos(ang) * v1.x / Math.sqrt(l1) + Math.sin(ang) * v2.x / Math.sqrt(l2)),
              y: r * (Math.cos(ang) * v1.y / Math.sqrt(l1) + Math.sin(ang) * v2.y / Math.sqrt(l2))
            };
            var xy = toPx(pt, DXR, DYR);
            if (t === 0) ctx.moveTo(xy[0], xy[1]); else ctx.lineTo(xy[0], xy[1]);
          }
          ctx.strokeStyle = "#d1d5db"; ctx.stroke();
        });
        var path = Core.descentPath(A, start, dlr, dsteps);
        ctx.beginPath();
        path.forEach(function (p, i) {
          var xy = toPx(p, DXR, DYR);
          if (i === 0) ctx.moveTo(xy[0], xy[1]); else ctx.lineTo(xy[0], xy[1]);
        });
        ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
        path.forEach(function (p) {
          var xy = toPx(p, DXR, DYR);
          ctx.beginPath(); ctx.arc(xy[0], xy[1], 3, 0, 2 * Math.PI);
          ctx.fillStyle = "#dc2626"; ctx.fill();
        });
        var last = path[path.length - 1];
        var diverged = Math.abs(last.x) > 20 || Math.abs(last.y) > 20;
        output.innerHTML = "f(x, y) = 0.5 (3x² + 2xy + 2y²)" +
          " &nbsp; steps: " + (path.length - 1) +
          " &nbsp; f = " + fmt(last.f, 4) +
          (diverged ? " &nbsp; <strong>diverged</strong>" : "") +
          "<br>Stability needs step size &lt; 2/lambda_max = " + fmt(2 / lamMax, 3) +
          ". Click the picture to move the start.";
      }
      canvas.addEventListener("click", function (ev) {
        var r = canvas.getBoundingClientRect();
        start = {
          x: (ev.clientX - r.left) / r.width * 10 - 5,
          y: (1 - (ev.clientY - r.top) / r.height) * 10 - 5
        };
        dsteps = 0; ddraw();
      });
      ddraw();
    }

    /* ----- MLP on XOR ----- */
    if (mode === "mlp") {
      var raw = Core.datasets.xor(seed);
      var mdata = raw.map(function (p) { return { x: (p.x - 5) / 5, y: (p.y - 5) / 5, c: p.c }; });
      var net = Core.mlpInit(7), msteps = 0, mloss = null, macc = null;
      button("Step 50", function () { mtrain(50); });
      button("Run 1000", function () { mtrain(1000); });
      button("Reset", function () { net = Core.mlpInit(7); msteps = 0; mloss = null; mdraw(); });
      function mtrain(s) {
        var r = Core.mlpTrain(mdata, net, 0.5, s);
        net = r.net; msteps += s; mloss = r.loss; macc = r.accuracy; mdraw();
      }
      function mdraw() {
        frame(XR, YR);
        var gx, gy, step = 0.25;
        for (gx = 0; gx <= 10; gx += step) {
          for (gy = 0; gy <= 10; gy += step) {
            var o = Core.mlpForward(net, { x: (gx - 5) / 5, y: (gy - 5) / 5 }).out;
            var xy = toPx({ x: gx, y: gy }, XR, YR);
            ctx.fillStyle = o >= 0.5
              ? "rgba(220,38,38," + (0.04 + 0.22 * (o - 0.5)) + ")"
              : "rgba(37,99,235," + (0.04 + 0.22 * (0.5 - o)) + ")";
            ctx.fillRect(xy[0] - W / 10 * step / 2, xy[1] - H / 10 * step / 2, W / 10 * step + 1, H / 10 * step + 1);
          }
        }
        drawPoints(raw, XR, YR, function (p) { return CLASS_COLORS[p.c]; });
        output.innerHTML = "Steps: " + msteps +
          (mloss === null ? " &nbsp; not trained yet" :
            " &nbsp; log-loss: " + fmt(mloss, 4) + " &nbsp; training accuracy: " + fmt(macc, 3)) +
          "<br>2 inputs, 4 hidden tanh units, 1 sigmoid output. Full-batch gradient descent, learning rate 0.5. XOR is not linearly separable, so the hidden layer has to bend the boundary.";
      }
      mdraw();
    }

    /* ----- agglomerative clustering ----- */
    if (mode === "hier") {
      var hdata = Core.datasets.clusters(seed).slice(0, 12);
      var hlink = "average", hstep = 0;
      var merges = Core.agglomerative(hdata, hlink);
      selectPreset("Linkage", ["single", "complete", "average"], function (nm) {
        hlink = nm; merges = Core.agglomerative(hdata, hlink); hstep = 0; hdraw();
      });
      button("Merge step", function () { if (hstep < merges.length) hstep++; hdraw(); });
      button("Run all", function () { hstep = merges.length; hdraw(); });
      button("Reset", function () { hstep = 0; hdraw(); });
      function hdraw() {
        frame(XR, YR);
        var clusters = hdata.map(function (_, i) { return [i]; });
        var lines = [];
        for (var s = 0; s < hstep; s++) {
          var m = merges[s];
          var ia = -1, ib = -1;
          clusters.forEach(function (cl, ci) {
            if (cl.length === m.a.length && cl[0] === m.a[0]) ia = ci;
            if (cl.length === m.b.length && cl[0] === m.b[0]) ib = ci;
          });
          if (ia >= 0 && ib >= 0) {
            var merged = clusters[ia].concat(clusters[ib]);
            clusters.splice(Math.max(ia, ib), 1);
            clusters[Math.min(ia, ib)] = merged;
          }
          lines.push("step " + (s + 1) + ": merge sizes " + m.a.length + " + " + m.b.length +
            " at distance " + fmt(m.dist, 3));
        }
        var assign = {};
        clusters.forEach(function (cl, ci) { cl.forEach(function (pi) { assign[pi] = ci; }); });
        drawPoints(hdata, XR, YR, function (p, i) { return CLASS_COLORS[assign[i] % CLASS_COLORS.length]; }, 5);
        output.innerHTML = "Merges done: " + hstep + " of " + merges.length +
          " &nbsp; clusters left: " + clusters.length +
          (lines.length ? "<br>" + lines.join("<br>") : "");
      }
      hdraw();
    }
  }

  function boot() {
    var sections = document.querySelectorAll("[data-model-playground]");
    for (var i = 0; i < sections.length; i++) initSection(sections[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(typeof window !== "undefined" ? window : globalThis);
