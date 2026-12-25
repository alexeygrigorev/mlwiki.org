/* MLWiki algorithm explorer.
 * Dependency-free. Core exported for Node verification.
 * Counting rules (identical in the Python reference):
 * SORT merge: split at floor(n/2). A comparison is one left<=right test
 *   while both halves are non-empty. A swap/move is one element written
 *   into the merged output (including leftover copies).
 *   Steps: initial state, then a snapshot after each merge completes.
 * SORT quick: pivot is the LAST element of the subarray (stated in UI).
 *   Lomuto partition. A comparison is one a[j] < pivot test for
 *   j in [lo, hi). A swap is an actual exchange of two different
 *   indices (self-swaps are not counted and not performed).
 *   Steps: initial, then a snapshot after each partition completes.
 * TRAVERSE: BFS marks a node when enqueued, visits on dequeue.
 *   DFS is iterative: neighbours pushed in reverse adjacency order,
 *   marked when pushed, visited on pop (matches recursive order on
 *   this graph's adjacency lists).
 * BST: a comparison is one existing node whose key is compared with
 *   the target during the search/insert walk. Delete with two
 *   children copies the predecessor (max of the left subtree) and
 *   deletes the predecessor node; the predecessor walk compares no keys.
 * HASH: division h(k)=k mod m; multiplication
 *   h(k)=floor(m*frac(k*A)), A=(sqrt(5)-1)/2.
 *   Chaining: probes for an insert = chain length examined (the whole
 *   chain is checked for a duplicate); a collision is an insert into
 *   a non-empty bucket (counted once). Duplicate keys are not stored.
 *   Open addressing (linear probing): probes = slots examined up to
 *   and including the empty slot (or the duplicate); collisions =
 *   occupied slots examined during the insert.
 * BLOOM: p = (1 - exp(-k n / m))^k; optimal k = (m/n) ln 2.
 */
(function (global) {
  "use strict";

  var GRAPH = {
    nodes: ["A", "B", "C", "D", "E", "F", "G", "H"],
    adjacency: {
      A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "F"], D: ["B"],
      E: ["B", "F", "G"], F: ["C", "E", "H"], G: ["E"], H: ["F"]
    },
    start: "A"
  };

  function parseArray(text) {
    if (Array.isArray(text)) return text.map(Number);
    return String(text).split(",").map(function (s) { return Number(s.trim()); })
      .filter(function (x) { return !isNaN(x); });
  }

  // ---- sorting ----
  function sortSteps(input, algo) {
    var a = input.slice();
    var cmp = 0, swp = 0;
    var steps = [{ array: a.slice(), comparisons: 0, swaps: 0, note: "start" }];
    function snap(note) { steps.push({ array: a.slice(), comparisons: cmp, swaps: swp, note: note }); }
    if (algo === "quick") {
      (function qs(lo, hi) {
        if (lo >= hi) return;
        var pivot = a[hi], i = lo;
        for (var j = lo; j < hi; j++) {
          cmp++;
          if (a[j] < pivot) {
            if (i !== j) { var t = a[i]; a[i] = a[j]; a[j] = t; swp++; }
            i++;
          }
        }
        if (i !== hi) { var u = a[i]; a[i] = a[hi]; a[hi] = u; swp++; }
        snap("partition [" + lo + ".." + hi + "] around pivot " + pivot + ", pivot lands at " + i);
        qs(lo, i - 1); qs(i + 1, hi);
      })(0, a.length - 1);
    } else {
      (function ms(lo, hi) { // sorts a[lo..hi]
        if (lo >= hi) return;
        var mid = lo + Math.floor((hi - lo + 1) / 2) - 1;
        ms(lo, mid); ms(mid + 1, hi);
        var left = a.slice(lo, mid + 1), right = a.slice(mid + 1, hi + 1);
        var x = 0, y = 0, k = lo;
        while (x < left.length && y < right.length) {
          cmp++;
          if (left[x] <= right[y]) a[k++] = left[x++]; else a[k++] = right[y++];
          swp++;
        }
        while (x < left.length) { a[k++] = left[x++]; swp++; }
        while (y < right.length) { a[k++] = right[y++]; swp++; }
        snap("merge [" + lo + ".." + mid + "] and [" + (mid + 1) + ".." + hi + "]");
      })(0, a.length - 1);
    }
    return { steps: steps, comparisons: cmp, swaps: swp, sorted: a.slice() };
  }

  // ---- traversal ----
  function traverseSteps(kind, graph) {
    graph = graph || GRAPH;
    var adj = graph.adjacency, start = graph.start;
    var seen = {}, order = [], steps = [];
    if (kind === "dfs") {
      var stack = [start]; seen[start] = true;
      steps.push({ order: [], frontier: stack.slice(), note: "push " + start });
      while (stack.length) {
        var v = stack.pop(); order.push(v);
        var nbrs = adj[v];
        for (var i = nbrs.length - 1; i >= 0; i--) {
          if (!seen[nbrs[i]]) { seen[nbrs[i]] = true; stack.push(nbrs[i]); }
        }
        steps.push({ order: order.slice(), frontier: stack.slice(), note: "visit " + v });
      }
    } else {
      var queue = [start]; seen[start] = true;
      steps.push({ order: [], frontier: queue.slice(), note: "enqueue " + start });
      while (queue.length) {
        var w = queue.shift(); order.push(w);
        adj[w].forEach(function (nb) { if (!seen[nb]) { seen[nb] = true; queue.push(nb); } });
        steps.push({ order: order.slice(), frontier: queue.slice(), note: "visit " + w });
      }
    }
    return { steps: steps, order: order };
  }

  // ---- BST ----
  function makeBST() { return { root: null }; }
  function node(key) { return { key: key, left: null, right: null }; }
  function inorder(n, out) { if (!n) return out; inorder(n.left, out); out.push(n.key); inorder(n.right, out); return out; }
  function bstInsert(tree, key) {
    var cmp = 0;
    if (!tree.root) { tree.root = node(key); return { inserted: true, comparisons: 0, inorder: inorder(tree.root, []) }; }
    var cur = tree.root;
    while (true) {
      cmp++;
      if (key === cur.key) return { inserted: false, comparisons: cmp, inorder: inorder(tree.root, []) };
      if (key < cur.key) { if (!cur.left) { cur.left = node(key); break; } cur = cur.left; }
      else { if (!cur.right) { cur.right = node(key); break; } cur = cur.right; }
    }
    return { inserted: true, comparisons: cmp, inorder: inorder(tree.root, []) };
  }
  function bstSearch(tree, key) {
    var cmp = 0, cur = tree.root;
    while (cur) { cmp++; if (key === cur.key) return { found: true, comparisons: cmp, inorder: inorder(tree.root, []) }; cur = key < cur.key ? cur.left : cur.right; }
    return { found: false, comparisons: cmp, inorder: inorder(tree.root, []) };
  }
  function bstDelete(tree, key) {
    // Comparisons = the search for the key; the structural removal
    // (including the predecessor walk) compares no keys for counting.
    var found = bstSearch(tree, key); var cmp = found.comparisons;
    if (!found.found) return { deleted: false, comparisons: cmp, inorder: inorder(tree.root, []) };
    function remove(n, k) {
      if (k < n.key) { n.left = remove(n.left, k); return n; }
      if (k > n.key) { n.right = remove(n.right, k); return n; }
      if (!n.left) return n.right;
      if (!n.right) return n.left;
      var pred = n.left; while (pred.right) pred = pred.right;
      n.key = pred.key;
      n.left = remove(n.left, pred.key);
      return n;
    }
    tree.root = remove(tree.root, key);
    return { deleted: true, comparisons: cmp, inorder: inorder(tree.root, []) };
  }
  function bstFrom(keys) { var t = makeBST(); keys.forEach(function (k) { bstInsert(t, k); }); return t; }
  function treeToNested(n) { if (!n) return null; return { key: n.key, left: treeToNested(n.left), right: treeToNested(n.right) }; }

  // ---- hash table ----
  var GOLDEN = (Math.sqrt(5) - 1) / 2;
  function hashOf(key, m, fn) {
    if (fn === "multiplication") { var x = key * GOLDEN; return Math.floor(m * (x - Math.floor(x))); }
    return ((key % m) + m) % m;
  }
  function hashInsert(state, key) {
    // state: {m, fn, mode, table, count, totalCollisions}
    var h = hashOf(key, state.m, state.fn), probes, collision = 0;
    if (state.mode === "chaining") {
      var chain = state.table[h];
      probes = chain.length;
      if (chain.indexOf(key) !== -1) return { inserted: false, probes: probes, collision: 0, slot: h };
      if (chain.length > 0) collision = 1;
      chain.push(key); state.count++;
    } else {
      probes = 0;
      for (var i = 0; i < state.m; i++) {
        var idx = (h + i) % state.m; probes++;
        if (state.table[idx] === null) { state.table[idx] = key; state.count++; break; }
        if (state.table[idx] === key) return { inserted: false, probes: probes, collision: probes - 1, slot: idx };
        collision++;
        if (i === state.m - 1) return { inserted: false, probes: probes, collision: collision, slot: -1, full: true };
      }
    }
    state.totalCollisions += collision;
    return { inserted: true, probes: probes, collision: collision, slot: state.mode === "chaining" ? h : (h + probes - 1) % state.m };
  }
  function makeHash(m, fn, mode) {
    var table = [];
    for (var i = 0; i < m; i++) table.push(mode === "chaining" ? [] : null);
    return { m: m, fn: fn, mode: mode, table: table, count: 0, totalCollisions: 0 };
  }
  function hashRun(m, fn, mode, keys) {
    var s = makeHash(m, fn, mode), records = [];
    keys.forEach(function (k) { var r = hashInsert(s, k); records.push({ key: k, inserted: r.inserted, probes: r.probes, collision: r.collision, slot: r.slot }); });
    return { records: records, totalCollisions: s.totalCollisions, count: s.count, loadFactor: s.count / s.m,
      table: s.table.map(function (c) { return Array.isArray(c) ? c.slice() : c; }) };
  }

  // ---- bloom ----
  function bloom(n, m, k) {
    var p = Math.pow(1 - Math.exp(-k * n / m), k);
    var opt = (m / n) * Math.LN2;
    return { p: p, optimalK: opt, optimalKInt: Math.max(1, Math.round(opt)) };
  }

  var core = { GRAPH: GRAPH, parseArray: parseArray, sortSteps: sortSteps, traverseSteps: traverseSteps,
    makeBST: makeBST, bstInsert: bstInsert, bstSearch: bstSearch, bstDelete: bstDelete, bstFrom: bstFrom,
    inorder: function (t) { return inorder(t.root, []); }, treeToNested: treeToNested,
    hashOf: hashOf, makeHash: makeHash, hashInsert: hashInsert, hashRun: hashRun, bloom: bloom };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.AlgorithmExplorer = core;

  // ---- browser UI ----
  if (typeof document === "undefined") return;
  function el(tag, text, cls) { var e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  function fmt(x) { return Math.round(x * 1e6) / 1e6; }

  document.querySelectorAll("[data-algorithm-explorer]").forEach(function (root) {
    var cfg = {};
    try { cfg = JSON.parse(root.getAttribute("data-config") || "{}"); } catch (e) {}
    var mode = cfg.mode || "sort";
    var out = root.querySelector(".ae-output");
    function line(t) { out.appendChild(el("div", t)); }
    function clear() { out.innerHTML = ""; }

    if (mode === "sort") {
      var arrIn = root.querySelector(".ae-array"), algoSel = root.querySelector(".ae-algo");
      if (cfg.algorithm) algoSel.value = cfg.algorithm;
      var steps = null, idx = 0;
      function rebuild() { steps = sortSteps(parseArray(arrIn.value), algoSel.value).steps; idx = 0; show(); }
      function show() { clear(); var s = steps[idx];
        line("step " + idx + " / " + (steps.length - 1) + ": " + s.note);
        line("array: " + s.array.join(", "));
        line("comparisons: " + s.comparisons + ", swaps/moves: " + s.swaps);
        if (idx === steps.length - 1) line("done. totals: comparisons " + s.comparisons + ", swaps/moves " + s.swaps); }
      root.querySelector(".ae-step").addEventListener("click", function () { if (!steps) rebuild(); if (idx < steps.length - 1) idx++; show(); });
      root.querySelector(".ae-run").addEventListener("click", function () { rebuild(); idx = steps.length - 1; show(); });
      root.querySelector(".ae-reset").addEventListener("click", rebuild);
      rebuild();
    }

    if (mode === "traverse") {
      var kindSel = root.querySelector(".ae-algo"), tsteps = null, ti = 0;
      line("graph: " + GRAPH.nodes.map(function (n) { return n + " -> " + GRAPH.adjacency[n].join(", "); }).join(" | "));
      line("start: " + GRAPH.start);
      function trebuild() { tsteps = traverseSteps(kindSel.value).steps; ti = 0; tshow(); }
      function tshow() { var s = tsteps[ti]; var extra = out.querySelector(".ae-live"); if (extra) extra.remove();
        var d = el("div", null, "ae-live");
        d.appendChild(el("div", "step " + ti + " / " + (tsteps.length - 1) + ": " + s.note));
        d.appendChild(el("div", "visit order: " + (s.order.join(", ") || "-")));
        d.appendChild(el("div", (kindSel.value === "dfs" ? "stack" : "queue") + ": " + (s.frontier.join(", ") || "-")));
        out.appendChild(d); }
      root.querySelector(".ae-step").addEventListener("click", function () { if (ti < tsteps.length - 1) ti++; tshow(); });
      root.querySelector(".ae-run").addEventListener("click", function () { ti = tsteps.length - 1; tshow(); });
      kindSel.addEventListener("change", trebuild);
      trebuild();
    }

    if (mode === "bst") {
      var tree = bstFrom([8, 3, 10, 1, 6, 14, 4, 7, 13]);
      var keyIn = root.querySelector(".ae-key");
      function render(msg) { clear(); line(msg);
        line("inorder: " + inorder(tree.root, []).join(", "));
        var pre = el("pre", JSON.stringify(treeToNested(tree.root)));
        out.appendChild(pre); }
      render("initial tree built from 8, 3, 10, 1, 6, 14, 4, 7, 13");
      root.querySelector(".ae-insert").addEventListener("click", function () { var k = Number(keyIn.value); var r = bstInsert(tree, k); render((r.inserted ? "inserted " : "already present: ") + k + ", comparisons: " + r.comparisons); });
      root.querySelector(".ae-search").addEventListener("click", function () { var k = Number(keyIn.value); var r = bstSearch(tree, k); render((r.found ? "found " : "not found: ") + k + ", comparisons: " + r.comparisons); });
      root.querySelector(".ae-delete").addEventListener("click", function () { var k = Number(keyIn.value); var r = bstDelete(tree, k); render((r.deleted ? "deleted " : "not found: ") + k + ", comparisons: " + r.comparisons); });
    }

    if (mode === "hash") {
      var sizeIn = root.querySelector(".ae-size"), fnSel = root.querySelector(".ae-fn"),
          modeSel = root.querySelector(".ae-hmode"), hkey = root.querySelector(".ae-key"), state = null;
      function hreset() { state = makeHash(Math.max(2, Number(sizeIn.value) || 11), fnSel.value, modeSel.value); clear(); line("empty table, size " + state.m); }
      root.querySelector(".ae-reset").addEventListener("click", hreset);
      [sizeIn, fnSel, modeSel].forEach(function (c) { c.addEventListener("change", hreset); });
      root.querySelector(".ae-insert").addEventListener("click", function () {
        var k = Number(hkey.value), r = hashInsert(state, k);
        var d = el("div", (r.inserted ? "inserted " : "duplicate/full: ") + k + " at " + r.slot + ", probes: " + r.probes +
          ", collisions so far: " + state.totalCollisions + ", load factor: " + fmt(state.count / state.m));
        out.appendChild(d);
        var t = el("div", "table: " + state.table.map(function (c, i) { return i + ":[" + (Array.isArray(c) ? c.join(",") : (c === null ? "" : c)) + "]"; }).join(" "));
        out.appendChild(t);
      });
      hreset();
    }

    if (mode === "bloom") {
      var nIn = root.querySelector(".ae-n"), mIn = root.querySelector(".ae-m"), kIn = root.querySelector(".ae-k");
      function calc() { var r = bloom(Number(nIn.value), Number(mIn.value), Number(kIn.value)); clear();
        line("false-positive probability: " + fmt(r.p));
        line("optimal k for this m/n: " + fmt(r.optimalK) + " (nearest integer " + r.optimalKInt + ")"); }
      root.querySelector(".ae-calc").addEventListener("click", calc); calc();
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
