/* MLWiki B-tree simulator. Dependency-free. Core exported for Node. */
(function (global) {
  "use strict";

  function minKeysFor(n) { return Math.ceil((n + 1) / 2) - 1; }

  function makeNode(keys, children) {
    return { keys: keys ? keys.slice() : [], children: children ? children.slice() : [] };
  }
  function cloneNode(node) {
    return { keys: node.keys.slice(), children: node.children.map(cloneNode) };
  }
  function createTree(n) {
    n = parseInt(n, 10);
    if (!(n >= 2 && n <= 4)) n = 3;
    return { n: n, root: makeNode([], []) };
  }
  function cloneTree(tree) { return { n: tree.n, root: cloneNode(tree.root) }; }
  function isLeaf(node) { return node.children.length === 0; }
  // Child index for k: number of keys less than k.
  function childIndex(node, k) {
    var i = 0;
    while (i < node.keys.length && node.keys[i] < k) i++;
    return i;
  }
  function fmtKeys(keys) { return "[" + keys.join(", ") + "]"; }

  function search(tree, k) {
    var path = [], node = tree.root;
    while (node) {
      path.push(node.keys.slice());
      var i = node.keys.indexOf(k);
      if (i !== -1) return { found: true, path: path };
      if (isLeaf(node)) return { found: false, path: path };
      node = node.children[childIndex(node, k)];
    }
    return { found: false, path: path };
  }

  function insert(tree, k) {
    var t = cloneTree(tree), events = [], path = [], node = t.root;
    while (true) {
      if (node.keys.indexOf(k) !== -1) {
        return { tree: t, events: ["already present: " + k] };
      }
      path.push(node);
      if (isLeaf(node)) break;
      node = node.children[childIndex(node, k)];
    }
    var leaf = path[path.length - 1];
    leaf.keys.splice(childIndex(leaf, k), 0, k);
    events.push("insert " + k + " into " + fmtKeys(leaf.keys));
    var i = path.length - 1;
    while (path[i].keys.length === t.n + 1) {
      var x = path[i], m = Math.floor((t.n + 1) / 2), median = x.keys[m];
      var left = makeNode(x.keys.slice(0, m), x.children.slice(0, m + 1));
      var right = makeNode(x.keys.slice(m + 1), x.children.slice(m + 1));
      events.push("split " + fmtKeys(x.keys) + ", median " + median + " moves up");
      if (i === 0) {
        t.root = makeNode([median], [left, right]);
        events.push("new root [" + median + "]");
        break;
      }
      var parent = path[i - 1], slot = parent.children.indexOf(x);
      parent.keys.splice(slot, 0, median);
      parent.children.splice(slot, 1, left, right);
      i--;
    }
    return { tree: t, events: events };
  }

  function remove(tree, k) {
    var t = cloneTree(tree), events = [], minKeys = minKeysFor(t.n);
    // Record the path to the node containing k.
    var path = [], node = t.root, foundAt = -1;
    while (node) {
      path.push(node);
      var idx = node.keys.indexOf(k);
      if (idx !== -1) { foundAt = idx; break; }
      if (isLeaf(node)) break;
      node = node.children[childIndex(node, k)];
    }
    if (foundAt === -1) return { tree: t, events: ["not present: " + k] };
    var holder = path[path.length - 1];
    if (!isLeaf(holder)) {
      // Replace k with its predecessor, then delete the predecessor from its leaf.
      var predPath = [holder.children[foundAt]], pnode = predPath[0];
      while (!isLeaf(pnode)) { pnode = pnode.children[pnode.children.length - 1]; predPath.push(pnode); }
      var pred = pnode.keys[pnode.keys.length - 1];
      events.push("replace " + k + " with predecessor " + pred);
      holder.keys[foundAt] = pred;
      pnode.keys.splice(pnode.keys.length - 1, 1);
      events.push("delete " + pred + " from leaf " + fmtKeys(pnode.keys));
      path = path.concat(predPath);
    } else {
      holder.keys.splice(foundAt, 1);
      events.push("delete " + k + " from leaf " + fmtKeys(holder.keys));
    }
    // Fix underflow bottom-up along the recorded path.
    for (var lvl = path.length - 1; lvl >= 1; lvl--) {
      var x = path[lvl];
      if (x.keys.length >= minKeys) continue;
      var p = path[lvl - 1], ci = p.children.indexOf(x);
      if (ci === -1) continue;
      var leftSib = ci > 0 ? p.children[ci - 1] : null;
      var rightSib = ci < p.children.length - 1 ? p.children[ci + 1] : null;
      if (leftSib && leftSib.keys.length > minKeys) {
        x.keys.unshift(p.keys[ci - 1]);
        p.keys[ci - 1] = leftSib.keys.pop();
        if (leftSib.children.length) x.children.unshift(leftSib.children.pop());
        events.push("borrow from left sibling through parent: " + fmtKeys(x.keys));
      } else if (rightSib && rightSib.keys.length > minKeys) {
        x.keys.push(p.keys[ci]);
        p.keys[ci] = rightSib.keys.shift();
        if (rightSib.children.length) x.children.push(rightSib.children.shift());
        events.push("borrow from right sibling through parent: " + fmtKeys(x.keys));
      } else if (leftSib) {
        leftSib.keys = leftSib.keys.concat([p.keys[ci - 1]], x.keys);
        leftSib.children = leftSib.children.concat(x.children);
        p.keys.splice(ci - 1, 1); p.children.splice(ci, 1);
        events.push("merge into left sibling: " + fmtKeys(leftSib.keys));
      } else if (rightSib) {
        x.keys = x.keys.concat([p.keys[ci]], rightSib.keys);
        x.children = x.children.concat(rightSib.children);
        p.keys.splice(ci, 1); p.children.splice(ci + 1, 1);
        events.push("merge with right sibling: " + fmtKeys(x.keys));
      }
    }
    if (t.root.keys.length === 0 && t.root.children.length > 0) {
      t.root = t.root.children[0];
      events.push("root shrinks: new root " + fmtKeys(t.root.keys));
    }
    return { tree: t, events: events };
  }

  function serializeNode(node) {
    return [node.keys.slice(), node.children.map(serializeNode)];
  }
  function serialize(tree) { return serializeNode(tree.root); }
  function levels(tree) {
    var rows = [], cur = [tree.root];
    while (cur.length) {
      rows.push(cur);
      var next = [];
      cur.forEach(function (nd) { nd.children.forEach(function (c) { next.push(c); }); });
      cur = next;
    }
    return rows;
  }

  var PRESET = [
    { op: "insert", key: 10 }, { op: "insert", key: 20 }, { op: "insert", key: 30 },
    { op: "insert", key: 32 }, { op: "insert", key: 7 }, { op: "insert", key: 150 },
    { op: "insert", key: 156 }, { op: "insert", key: 179 }, { op: "insert", key: 160 },
    { op: "insert", key: 120 }, { op: "insert", key: 180 }, { op: "insert", key: 45 },
    { op: "search", key: 35 }, { op: "delete", key: 50 }
  ];

  var core = { createTree: createTree, insert: insert, remove: remove, search: search, serialize: serialize, minKeysFor: minKeysFor, levels: levels, PRESET: PRESET };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiBTreeSimulator = core;
  if (typeof document === "undefined") return;

  function init(root) {
    var cfg = {}; try { cfg = JSON.parse(root.getAttribute("data-config") || "{}"); } catch (e) {}
    var nSel = root.querySelector(".bt-n"), keyIn = root.querySelector(".bt-key"),
        out = root.querySelector(".bt-out"), view = root.querySelector(".bt-view");
    var history = [], hIndex = -1, presetIndex = 0;

    function snapshot(tree, message, highlight) {
      return { tree: cloneTree(tree), message: message, highlight: highlight || null };
    }
    function render() {
      var snap = history[hIndex];
      view.innerHTML = "";
      levels(snap.tree).forEach(function (row) {
        var div = document.createElement("div"); div.className = "bt-row";
        row.forEach(function (nd) {
          var span = document.createElement("span"); span.className = "bt-node";
          if (snap.highlight && snap.highlight.some(function (ka) { return ka.join(",") === nd.keys.join(","); })) span.className += " bt-hl";
          span.textContent = nd.keys.join(", ");
          div.appendChild(span);
        });
        view.appendChild(div);
      });
      out.textContent = snap.message;
    }
    function push(snap) {
      history = history.slice(0, hIndex + 1);
      history.push(snap); hIndex++; render();
    }
    function apply(op, key) {
      var cur = history[hIndex].tree, res, message, highlight = null;
      if (op === "insert") { res = insert(cur, key); message = res.events.join("; ") + "."; push(snapshot(res.tree, message, null)); }
      else if (op === "delete") { res = remove(cur, key); message = res.events.join("; ") + "."; push(snapshot(res.tree, message, null)); }
      else { var s = search(cur, key); highlight = s.path; message = (s.found ? "found " : "not found: ") + key + "; path: " + s.path.map(fmtKeys).join(" -> ") + "."; push(snapshot(cur, message, highlight)); }
    }
    function reset() {
      history = [snapshot(createTree(parseInt(nSel.value, 10)), "Empty tree. Order n = " + nSel.value + ".", null)];
      hIndex = 0; presetIndex = 0; render();
    }
    root.querySelector(".bt-insert").addEventListener("click", function () { var k = parseInt(keyIn.value, 10); if (!isNaN(k)) apply("insert", k); });
    root.querySelector(".bt-delete").addEventListener("click", function () { var k = parseInt(keyIn.value, 10); if (!isNaN(k)) apply("delete", k); });
    root.querySelector(".bt-search").addEventListener("click", function () { var k = parseInt(keyIn.value, 10); if (!isNaN(k)) apply("search", k); });
    root.querySelector(".bt-step").addEventListener("click", function () {
      if (hIndex < history.length - 1) { hIndex++; if (presetIndex < PRESET.length) presetIndex++; render(); return; }
      if (presetIndex >= PRESET.length) { out.textContent = "Preset sequence finished. Reset to run it again."; return; }
      var step = PRESET[presetIndex]; presetIndex++; apply(step.op, step.key);
    });
    root.querySelector(".bt-back").addEventListener("click", function () { if (hIndex > 0) { hIndex--; if (presetIndex > 0) presetIndex--; render(); } });
    root.querySelector(".bt-reset").addEventListener("click", reset);
    nSel.addEventListener("change", reset);
    reset();
  }
  document.addEventListener("DOMContentLoaded", function () { document.querySelectorAll("[data-btree-simulator]").forEach(init); });
})(typeof window !== "undefined" ? window : globalThis);
