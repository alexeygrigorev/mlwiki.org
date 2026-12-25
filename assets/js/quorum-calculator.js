/* MLWiki quorum + consistent hashing calculator. Dependency-free. Core exported for Node. */
(function (global) {
  "use strict";
  function choose(n, k) {
    if (k < 0 || k > n) return 0;
    k = Math.min(k, n - k); var r = 1;
    for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
    return r;
  }
  // Standard probabilistic quorum model: a read quorum of R nodes is chosen
  // uniformly at random; it is stale iff it contains none of the W nodes that
  // hold the latest write. P(stale) = C(N-W, R) / C(N, R), 0 if R > N-W.
  function staleProbability(N, R, W) {
    if (R > N - W) return 0;
    return choose(N - W, R) / choose(N, R);
  }
  function quorum(N, R, W) {
    return { N: N, R: R, W: W, strong: R + W > N, readIntersectsWrite: R + W > N, readQuorumMajority: R > N / 2, staleProbability: staleProbability(N, R, W) };
  }
  // FNV-1a 32-bit string hash.
  function fnv1a(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i) & 0xff; h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  function buildRing(nodes, vnodes) {
    var ring = [];
    for (var j = 0; j < nodes; j++) for (var v = 0; v < vnodes; v++) ring.push({ pos: fnv1a("node-" + j + "-v" + v), node: j });
    ring.sort(function (a, b) { return a.pos - b.pos || a.node - b.node; });
    return ring;
  }
  function owner(ring, keyHash) {
    var lo = 0, hi = ring.length - 1, ans = 0;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (ring[mid].pos >= keyHash) { ans = mid; hi = mid - 1; } else lo = mid + 1; }
    if (ring[ring.length - 1].pos < keyHash) ans = 0;
    return ring[ans].node;
  }
  function hashing(nodes, keys, vnodes) {
    var ring = buildRing(nodes, vnodes), counts = new Array(nodes).fill(0), owners = [];
    for (var i = 0; i < keys; i++) { var o = owner(ring, fnv1a("key-" + i)); owners.push(o); counts[o]++; }
    var ring2 = buildRing(nodes + 1, vnodes), moved = 0;
    for (var k = 0; k < keys; k++) if (owner(ring2, fnv1a("key-" + k)) !== owners[k]) moved++;
    return { nodes: nodes, keys: keys, vnodes: vnodes, counts: counts, shares: counts.map(function (c) { return keys ? c / keys : 0; }), moved: moved, movedFraction: keys ? moved / keys : 0, owners: owners };
  }
  var core = { choose: choose, staleProbability: staleProbability, quorum: quorum, fnv1a: fnv1a, buildRing: buildRing, owner: owner, hashing: hashing };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiQuorumCalculator = core;
  if (typeof document === "undefined") return;
  function fmt(x) { return Number(x).toPrecision(6).replace(/\.?0+$/, ""); }
  function init(root) {
    var cfg = {}; try { cfg = JSON.parse(root.getAttribute("data-config") || "{}"); } catch (e) {}
    var mode = cfg.mode || "quorum", out = root.querySelector(".quorum-out");
    function num(cls) { return parseInt(root.querySelector(cls).value, 10); }
    function run() {
      try {
        if (mode === "quorum") {
          var N = num(".q-n"), R = num(".q-r"), W = num(".q-w");
          root.querySelector(".q-n-v").textContent = N; root.querySelector(".q-r-v").textContent = R; root.querySelector(".q-w-v").textContent = W;
          var q = quorum(N, R, W);
          out.textContent = "R + W = " + (R + W) + ", N = " + N + ". R + W > N: " + (q.strong ? "yes - every read quorum intersects every write quorum, reads are strongly consistent." : "no - a read quorum can miss the latest write.") + " R > N/2: " + (q.readQuorumMajority ? "yes." : "no.") + " Stale-read probability C(N-W, R)/C(N, R) = " + fmt(q.staleProbability) + ".";
        } else {
          var nd = num(".h-nodes"), ky = num(".h-keys"), vn = num(".h-vnodes");
          root.querySelector(".h-nodes-v").textContent = nd; root.querySelector(".h-keys-v").textContent = ky; root.querySelector(".h-vnodes-v").textContent = vn;
          var h = hashing(nd, ky, vn);
          out.textContent = "Keys per node: " + h.counts.map(function (c, i) { return "node-" + i + ": " + c + " (" + fmt(h.shares[i] * 100) + "%)"; }).join("; ") + ". Adding one node moves " + h.moved + " of " + ky + " keys (" + fmt(h.movedFraction * 100) + "%).";
        }
      } catch (e) { out.textContent = e.message; }
    }
    root.querySelectorAll("input[type=range]").forEach(function (el) { el.addEventListener("input", run); }); run();
  }
  document.addEventListener("DOMContentLoaded", function () { document.querySelectorAll("[data-quorum-calculator]").forEach(init); });
})(typeof window !== "undefined" ? window : globalThis);
