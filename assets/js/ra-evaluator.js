/* MLWiki relational algebra evaluator. Dependency-free. Core exported for Node. */
(function (global) {
  "use strict";

  function dedupeRows(rows) {
    var seen = {}, out = [];
    rows.forEach(function (row) {
      var key = JSON.stringify(row);
      if (!seen[key]) { seen[key] = true; out.push(row.slice()); }
    });
    return out;
  }

  function makeRel(attrs, rows) {
    return { attrs: attrs.slice(), rows: dedupeRows(rows) };
  }

  function parseTable(schemaStr, rowsText) {
    if (typeof schemaStr !== "string" || !schemaStr.trim()) {
      throw new Error("Schema is empty: give attribute names separated by commas.");
    }
    var attrs = schemaStr.split(",").map(function (s) { return s.trim(); });
    attrs.forEach(function (a) {
      if (!a) throw new Error("Schema contains an empty attribute name.");
    });
    var seen = {};
    attrs.forEach(function (a) {
      if (seen[a]) throw new Error("Schema contains duplicate attribute " + a + ".");
      seen[a] = true;
    });
    var rows = [];
    String(rowsText == null ? "" : rowsText).split(/\r?\n/).forEach(function (line, i) {
      if (!line.trim()) return;
      var cells = line.split(",").map(function (s) { return s.trim(); });
      if (cells.length !== attrs.length) {
        throw new Error("Row " + (i + 1) + " has " + cells.length + " values but the schema has " + attrs.length + " attributes.");
      }
      rows.push(cells);
    });
    return makeRel(attrs, rows);
  }

  function isNumeric(v) { return /^-?\d+(\.\d+)?$/.test(v); }

  function valuesEqual(a, b) {
    if (isNumeric(a) && isNumeric(b)) return Number(a) === Number(b);
    return a === b;
  }

  function compareValues(a, b) {
    if (isNumeric(a) && isNumeric(b)) {
      var d = Number(a) - Number(b);
      return d < 0 ? -1 : d > 0 ? 1 : 0;
    }
    return a < b ? -1 : a > b ? 1 : 0;
  }

  function applyOp(cmp, op) {
    if (op === "=") return cmp === 0;
    if (op === "≠") return cmp !== 0;
    if (op === "<") return cmp < 0;
    if (op === "≤") return cmp <= 0;
    if (op === ">") return cmp > 0;
    if (op === "≥") return cmp >= 0;
    throw new Error("Unknown operator " + op + ".");
  }

  function normalizeOp(op) {
    if (op === ">=" || op === "≥") return "≥";
    if (op === "<=" || op === "≤") return "≤";
    if (op === "!=" || op === "<>" || op === "≠") return "≠";
    return op;
  }

  function stripQuotes(v) {
    if (v.length >= 2 && ((v.charAt(0) === '"' && v.charAt(v.length - 1) === '"') || (v.charAt(0) === "'" && v.charAt(v.length - 1) === "'"))) {
      return v.slice(1, -1);
    }
    return v;
  }

  // Condition: terms joined by ∧ or AND. Each term is "attr op value" or
  // "attr op attr", op in =, ≠, <, ≤, >, ≥ (ASCII spellings >=, <=, != also work).
  function parseCondition(condStr) {
    if (typeof condStr !== "string" || !condStr.trim()) {
      throw new Error("Selection needs a condition, e.g. A ≥ 3.");
    }
    var parts = condStr.split(/∧|\s+AND\s+/i);
    return parts.map(function (part) {
      var m = part.match(/^\s*(.+?)\s*(≠|>=|<=|≥|≤|!=|<>|=|<|>)\s*(.+?)\s*$/);
      if (!m) throw new Error("Cannot parse condition term: " + part.trim());
      return { attr: m[1].trim(), op: normalizeOp(m[2]), rhs: stripQuotes(m[3].trim()) };
    });
  }

  function select(rel, condStr) {
    var terms = parseCondition(condStr);
    terms.forEach(function (t) {
      if (rel.attrs.indexOf(t.attr) === -1) {
        throw new Error("Attribute " + t.attr + " is not in the relation (" + rel.attrs.join(", ") + ").");
      }
    });
    var rows = rel.rows.filter(function (row) {
      return terms.every(function (t) {
        var left = row[rel.attrs.indexOf(t.attr)];
        var right = rel.attrs.indexOf(t.rhs) !== -1 ? row[rel.attrs.indexOf(t.rhs)] : t.rhs;
        return applyOp(compareValues(left, right), t.op);
      });
    });
    return makeRel(rel.attrs, rows);
  }

  function project(rel, attrList) {
    var list = Array.isArray(attrList)
      ? attrList.map(function (s) { return String(s).trim(); })
      : String(attrList).split(",").map(function (s) { return s.trim(); });
    list = list.filter(function (s) { return s.length > 0; });
    if (!list.length) throw new Error("Projection needs at least one attribute.");
    list.forEach(function (a) {
      if (rel.attrs.indexOf(a) === -1) {
        throw new Error("Attribute " + a + " is not in the relation (" + rel.attrs.join(", ") + ").");
      }
    });
    var idx = list.map(function (a) { return rel.attrs.indexOf(a); });
    var rows = rel.rows.map(function (row) { return idx.map(function (i) { return row[i]; }); });
    return makeRel(list, rows);
  }

  function requireSameSchema(a, b, opName) {
    var same = a.attrs.length === b.attrs.length && a.attrs.every(function (x, i) { return x === b.attrs[i]; });
    if (!same) {
      throw new Error(opName + " requires identical schemas (same attributes in the same order), but the left schema is (" + a.attrs.join(", ") + ") and the right schema is (" + b.attrs.join(", ") + ").");
    }
  }

  function rowKey(row) { return JSON.stringify(row); }

  function union(a, b) {
    requireSameSchema(a, b, "Union");
    return makeRel(a.attrs, a.rows.concat(b.rows));
  }

  function intersect(a, b) {
    requireSameSchema(a, b, "Intersection");
    var inB = {};
    b.rows.forEach(function (r) { inB[rowKey(r)] = true; });
    return makeRel(a.attrs, a.rows.filter(function (r) { return inB[rowKey(r)]; }));
  }

  function difference(a, b) {
    requireSameSchema(a, b, "Difference");
    var inB = {};
    b.rows.forEach(function (r) { inB[rowKey(r)] = true; });
    return makeRel(a.attrs, a.rows.filter(function (r) { return !inB[rowKey(r)]; }));
  }

  function product(a, b) {
    var overlap = a.attrs.filter(function (x) { return b.attrs.indexOf(x) !== -1; });
    if (overlap.length) {
      throw new Error("Cartesian product requires disjoint schemas, but both relations have attribute " + overlap[0] + ".");
    }
    var rows = [];
    a.rows.forEach(function (ra) { b.rows.forEach(function (rb) { rows.push(ra.concat(rb)); }); });
    return makeRel(a.attrs.concat(b.attrs), rows);
  }

  function naturalJoin(a, b) {
    var common = a.attrs.filter(function (x) { return b.attrs.indexOf(x) !== -1; });
    if (!common.length) return product(a, b);
    var extraIdx = [];
    b.attrs.forEach(function (x, i) { if (common.indexOf(x) === -1) extraIdx.push(i); });
    var attrs = a.attrs.concat(extraIdx.map(function (i) { return b.attrs[i]; }));
    var rows = [];
    a.rows.forEach(function (ra) {
      b.rows.forEach(function (rb) {
        var match = common.every(function (c) {
          return valuesEqual(ra[a.attrs.indexOf(c)], rb[b.attrs.indexOf(c)]);
        });
        if (match) rows.push(ra.concat(extraIdx.map(function (i) { return rb[i]; })));
      });
    });
    return makeRel(attrs, rows);
  }

  function renamePrefix(rel, prefix) {
    var p = String(prefix == null ? "" : prefix).trim();
    if (!p) throw new Error("Renaming needs a prefix, e.g. T.");
    if (/[\s,]/.test(p)) throw new Error("Prefix must be a single name without spaces or commas.");
    return makeRel(rel.attrs.map(function (a) { return p + "." + a; }), rel.rows);
  }

  function displayCondition(condStr) {
    return String(condStr)
      .replace(/>=/g, "≥").replace(/<=/g, "≤")
      .replace(/!=|<>/g, "≠")
      .replace(/\s+AND\s+/gi, " ∧ ")
      .replace(/\s+/g, " ").trim();
  }

  // exprString(op, opts): opts carries source/left/right names and parameters.
  function exprString(op, opts) {
    opts = opts || {};
    var src = opts.source || "R", left = opts.left || "R", right = opts.right || "S";
    if (op === "select") return "σ_{" + displayCondition(opts.condition || "") + "}(" + src + ")";
    if (op === "project") {
      var list = Array.isArray(opts.attrs) ? opts.attrs.join(", ") : String(opts.attrs || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean).join(", ");
      return "π_{" + list + "}(" + src + ")";
    }
    if (op === "rename") return "ρ_" + String(opts.prefix || "").trim() + "(" + src + ")";
    if (op === "union") return left + " ∪ " + right;
    if (op === "intersect") return left + " ∩ " + right;
    if (op === "difference") return left + " − " + right;
    if (op === "product") return left + " × " + right;
    if (op === "join") return left + " ⋈ " + right;
    throw new Error("Unknown operation " + op + ".");
  }

  var core = {
    parseTable: parseTable, select: select, project: project,
    union: union, intersect: intersect, difference: difference,
    product: product, naturalJoin: naturalJoin, renamePrefix: renamePrefix,
    exprString: exprString
  };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiRAEvaluator = core;
  if (typeof document === "undefined") return;

  function init(root) {
    var lastResult = null, lastExpr = "";
    var opSel = root.querySelector(".ra-op");
    var srcSel = root.querySelector(".ra-source");
    var leftSel = root.querySelector(".ra-left");
    var rightSel = root.querySelector(".ra-right");
    var unaryBox = root.querySelector(".ra-unary");
    var binaryBox = root.querySelector(".ra-binary");
    var condBox = root.querySelector(".ra-param-condition");
    var attrsBox = root.querySelector(".ra-param-attrs");
    var prefixBox = root.querySelector(".ra-param-prefix");
    var outExpr = root.querySelector(".ra-out-expr");
    var outBox = root.querySelector(".ra-out");
    var errBox = root.querySelector(".ra-error");

    var UNARY = { select: true, project: true, rename: true };

    function syncVisibility() {
      var op = opSel.value, unary = !!UNARY[op];
      unaryBox.style.display = unary ? "" : "none";
      binaryBox.style.display = unary ? "none" : "";
      condBox.style.display = op === "select" ? "" : "none";
      attrsBox.style.display = op === "project" ? "" : "none";
      prefixBox.style.display = op === "rename" ? "" : "none";
    }

    function getRel(key) {
      if (key === "R") return parseTable(root.querySelector(".ra-r-schema").value, root.querySelector(".ra-r-rows").value);
      if (key === "S") return parseTable(root.querySelector(".ra-s-schema").value, root.querySelector(".ra-s-rows").value);
      if (key === "Result") {
        if (!lastResult) throw new Error("There is no result yet: apply an operation first.");
        return lastResult;
      }
      throw new Error("Unknown source " + key + ".");
    }

    function nameOf(key) { return key === "Result" ? lastExpr : key; }

    function enableResultOption(sel) {
      var has = Array.prototype.some.call(sel.options, function (o) { return o.value === "Result"; });
      if (!has) {
        var opt = document.createElement("option");
        opt.value = "Result"; opt.textContent = "Result";
        sel.appendChild(opt);
      }
    }

    function render(rel) {
      outBox.textContent = "";
      var table = document.createElement("table");
      var thead = document.createElement("thead");
      var hrow = document.createElement("tr");
      rel.attrs.forEach(function (a) {
        var th = document.createElement("th"); th.textContent = a; hrow.appendChild(th);
      });
      thead.appendChild(hrow); table.appendChild(thead);
      var tbody = document.createElement("tbody");
      rel.rows.forEach(function (row) {
        var tr = document.createElement("tr");
        row.forEach(function (v) {
          var td = document.createElement("td"); td.textContent = v; tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      outBox.appendChild(table);
      var note = document.createElement("p");
      note.textContent = rel.rows.length === 1 ? "1 tuple." : rel.rows.length + " tuples.";
      outBox.appendChild(note);
    }

    function apply() {
      errBox.textContent = ""; outExpr.textContent = "";
      try {
        var op = opSel.value, result, expr;
        if (UNARY[op]) {
          var rel = getRel(srcSel.value), srcName = nameOf(srcSel.value);
          if (op === "select") {
            var cond = root.querySelector(".ra-cond").value;
            result = select(rel, cond);
            expr = exprString("select", { source: srcName, condition: cond });
          } else if (op === "project") {
            var attrs = root.querySelector(".ra-attrs").value;
            result = project(rel, attrs);
            expr = exprString("project", { source: srcName, attrs: attrs });
          } else {
            var prefix = root.querySelector(".ra-prefix").value;
            result = renamePrefix(rel, prefix);
            expr = exprString("rename", { source: srcName, prefix: prefix });
          }
        } else {
          var a = getRel(leftSel.value), b = getRel(rightSel.value);
          var ln = nameOf(leftSel.value), rn = nameOf(rightSel.value);
          if (op === "union") result = union(a, b);
          else if (op === "intersect") result = intersect(a, b);
          else if (op === "difference") result = difference(a, b);
          else if (op === "product") result = product(a, b);
          else if (op === "join") result = naturalJoin(a, b);
          else throw new Error("Unknown operation " + op + ".");
          expr = exprString(op, { left: ln, right: rn });
        }
        lastResult = result; lastExpr = expr;
        [srcSel, leftSel, rightSel].forEach(enableResultOption);
        outExpr.textContent = expr;
        render(result);
      } catch (e) {
        errBox.textContent = e.message;
      }
    }

    opSel.addEventListener("change", syncVisibility);
    root.querySelector(".ra-apply").addEventListener("click", apply);
    syncVisibility();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-ra-evaluator]").forEach(init);
  });
})(typeof window !== "undefined" ? window : globalThis);
