/* MLWiki interactive matrix multiplication stepper.
 * Dependency-free. The core is exported when this file is loaded in Node
 * so the published arithmetic can be checked against numpy.
 */
(function (global) {
  "use strict";

  function isMatrix(M) {
    return Array.isArray(M) && M.length > 0 && Array.isArray(M[0]);
  }

  function multiply(A, B) {
    if (!isMatrix(A) || !isMatrix(B)) throw new Error("Both operands must be matrices.");
    var m = A.length, n = A[0].length, nB = B.length, p = B[0].length;
    if (n !== nB) {
      throw new Error("Inner dimensions must agree: A has " + n + " columns, B has " + nB + " rows.");
    }
    var C = [];
    for (var i = 0; i < m; i++) {
      var row = [];
      for (var j = 0; j < p; j++) row.push(computeCell(A, B, i, j).sum);
      C.push(row);
    }
    return C;
  }

  /* Terms of one result cell: c_ij = sum_k a_ik * b_kj, with running sums. */
  function computeCell(A, B, i, j) {
    var terms = [];
    var sum = 0;
    for (var k = 0; k < A[0].length; k++) {
      var product = A[i][k] * B[k][j];
      sum += product;
      terms.push({ k: k, a: A[i][k], b: B[k][j], product: product, runningSum: sum });
    }
    return { i: i, j: j, terms: terms, sum: sum };
  }

  function formatNumber(x) {
    if (typeof x !== "number" || !isFinite(x)) return String(x);
    var rounded = Math.round(x * 1e10) / 1e10;
    if (Math.abs(rounded - Math.round(rounded)) < 1e-9) return String(Math.round(rounded));
    return String(parseFloat(rounded.toFixed(6)));
  }

  var SUBSCRIPTS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
  function subscript(n) {
    return String(n).split("").map(function (d) { return SUBSCRIPTS[Number(d)]; }).join("");
  }
  function cellName(i, j) {
    return "c" + subscript(i + 1) + subscript(j + 1);
  }

  var PRESETS = {
    "worked-example": {
      label: "Worked example",
      A: [[2, 5], [1, 3]],
      B: [[1], [2]]
    },
    "identity": {
      label: "Identity",
      A: [[2, 5], [1, 3]],
      B: [[1, 0], [0, 1]]
    },
    "three-by-three": {
      label: "3 × 3",
      A: [[1, 2, 3], [4, 5, 6], [7, 8, 10]],
      B: [[2, 0, 1], [1, 3, 0], [0, 1, 2]]
    }
  };

  function clone(M) {
    return M.map(function (row) { return row.slice(); });
  }

  function blankMatrix(rows, cols, fill) {
    var M = [];
    for (var i = 0; i < rows; i++) {
      var row = [];
      for (var j = 0; j < cols; j++) row.push(fill);
      M.push(row);
    }
    return M;
  }

  function initStepper(root) {
    var defaultPreset = root.getAttribute("data-preset") || "worked-example";
    if (!PRESETS[defaultPreset]) defaultPreset = "worked-example";

    var state = {
      A: clone(PRESETS[defaultPreset].A),
      B: clone(PRESETS[defaultPreset].B),
      cellIndex: 0,   /* which result cell is being computed, row-major */
      termIndex: 0,   /* how many terms of the current cell are done */
      timer: null
    };

    root.innerHTML = "";

    var controls = document.createElement("div");
    controls.className = "matrix-mult-controls";
    root.appendChild(controls);

    function sizeSelect(labelText, value, min, max, onChange) {
      var wrap = document.createElement("label");
      wrap.className = "matrix-mult-size";
      wrap.appendChild(document.createTextNode(labelText + " "));
      var sel = document.createElement("select");
      for (var v = min; v <= max; v++) {
        var opt = document.createElement("option");
        opt.value = String(v);
        opt.textContent = String(v);
        if (v === value) opt.selected = true;
        sel.appendChild(opt);
      }
      sel.addEventListener("change", function () { onChange(parseInt(sel.value, 10)); });
      wrap.appendChild(sel);
      controls.appendChild(wrap);
      return sel;
    }

    var mSel, nSel, pSel;
    function rebuildSizeSelectors() {
      controls.innerHTML = "";
      mSel = sizeSelect("Rows of A", state.A.length, 2, 4, function (v) { resize(v, state.A[0].length, state.B[0].length); });
      nSel = sizeSelect("Columns of A = rows of B", state.A[0].length, 2, 4, function (v) { resize(state.A.length, v, state.B[0].length); });
      pSel = sizeSelect("Columns of B", state.B[0].length, 1, 4, function (v) { resize(state.A.length, state.A[0].length, v); });
      var presetWrap = document.createElement("span");
      presetWrap.className = "matrix-mult-presets";
      Object.keys(PRESETS).forEach(function (key) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "matrix-mult-preset";
        btn.textContent = PRESETS[key].label;
        btn.addEventListener("click", function () { applyPreset(key); });
        presetWrap.appendChild(btn);
      });
      controls.appendChild(presetWrap);
    }

    function resize(m, n, p) {
      stopPlay();
      var newA = blankMatrix(m, n, 0);
      var newB = blankMatrix(n, p, 0);
      var i, j;
      for (i = 0; i < Math.min(m, state.A.length); i++)
        for (j = 0; j < Math.min(n, state.A[0].length); j++) newA[i][j] = state.A[i][j];
      for (i = 0; i < Math.min(n, state.B.length); i++)
        for (j = 0; j < Math.min(p, state.B[0].length); j++) newB[i][j] = state.B[i][j];
      state.A = newA;
      state.B = newB;
      resetComputation();
      rebuildSizeSelectors();
      render();
    }

    function applyPreset(key) {
      stopPlay();
      state.A = clone(PRESETS[key].A);
      state.B = clone(PRESETS[key].B);
      resetComputation();
      rebuildSizeSelectors();
      render();
    }

    function resetComputation() {
      state.cellIndex = 0;
      state.termIndex = 0;
    }

    var stage = document.createElement("div");
    stage.className = "matrix-mult-stage";
    root.appendChild(stage);

    var explain = document.createElement("p");
    explain.className = "matrix-mult-explain";
    root.appendChild(explain);

    var stepControls = document.createElement("div");
    stepControls.className = "matrix-mult-step-controls";
    var stepBtn = document.createElement("button");
    stepBtn.type = "button";
    stepBtn.className = "matrix-mult-button";
    stepBtn.textContent = "Step";
    stepBtn.addEventListener("click", function () { stopPlay(); advance(); });
    var playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "matrix-mult-button";
    playBtn.textContent = "Play all";
    playBtn.addEventListener("click", function () {
      if (state.timer) { stopPlay(); return; }
      if (isDone()) resetComputation();
      playBtn.textContent = "Pause";
      state.timer = setInterval(function () {
        if (isDone()) { stopPlay(); render(); return; }
        advance();
      }, 900);
    });
    var restartBtn = document.createElement("button");
    restartBtn.type = "button";
    restartBtn.className = "matrix-mult-button";
    restartBtn.textContent = "Restart";
    restartBtn.addEventListener("click", function () { stopPlay(); resetComputation(); render(); });
    stepControls.appendChild(stepBtn);
    stepControls.appendChild(playBtn);
    stepControls.appendChild(restartBtn);
    root.appendChild(stepControls);

    function stopPlay() {
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      playBtn.textContent = "Play all";
    }

    function dims() {
      return { m: state.A.length, n: state.A[0].length, p: state.B[0].length };
    }

    function totalCells() {
      var d = dims();
      return d.m * d.p;
    }

    function isDone() {
      var d = dims();
      return state.cellIndex >= totalCells() ||
        (state.cellIndex === totalCells() - 1 && state.termIndex >= d.n);
    }

    function currentCell() {
      var d = dims();
      return { i: Math.floor(state.cellIndex / d.p), j: state.cellIndex % d.p };
    }

    function advance() {
      if (isDone()) return;
      var d = dims();
      if (state.termIndex >= d.n) {
        state.termIndex = 0;
        state.cellIndex++;
      } else {
        state.termIndex++;
      }
      render();
    }

    function jumpToCell(i, j) {
      stopPlay();
      var d = dims();
      state.cellIndex = i * d.p + j;
      state.termIndex = 0;
      render();
    }

    function matrixTable(M, name, editable, highlight) {
      var table = document.createElement("table");
      table.className = "matrix-mult-matrix";
      var tbody = document.createElement("tbody");
      M.forEach(function (row, i) {
        var tr = document.createElement("tr");
        row.forEach(function (value, j) {
          var td = document.createElement("td");
          var key = name + ":" + i + ":" + j;
          if (highlight.cell === key) td.className = "mm-cell-current";
          else if (highlight.line && highlight.line.indexOf(key) !== -1) td.className = "mm-cell-line";
          if (editable) {
            var input = document.createElement("input");
            input.type = "number";
            input.step = "any";
            input.value = formatNumber(value);
            input.setAttribute("aria-label", name + " row " + (i + 1) + " column " + (j + 1));
            input.addEventListener("input", function () {
              var parsed = parseFloat(input.value);
              M[i][j] = isNaN(parsed) ? 0 : parsed;
              resetComputation();
              render({ keepFocus: { name: name, i: i, j: j } });
            });
            td.appendChild(input);
          } else {
            td.textContent = formatNumber(value);
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      return table;
    }

    function resultTable(highlight) {
      var d = dims();
      var table = document.createElement("table");
      table.className = "matrix-mult-matrix matrix-mult-result";
      var tbody = document.createElement("tbody");
      for (var i = 0; i < d.m; i++) {
        var tr = document.createElement("tr");
        for (var j = 0; j < d.p; j++) {
          var td = document.createElement("td");
          var idx = i * d.p + j;
          var isCurrent = idx === state.cellIndex && state.termIndex < d.n;
          if (isCurrent) td.className = "mm-cell-target";
          if (idx < state.cellIndex || (idx === state.cellIndex && state.termIndex >= d.n)) {
            td.textContent = formatNumber(computeCell(state.A, state.B, i, j).sum);
            td.className += " mm-cell-done";
          } else {
            td.textContent = "·";
          }
          td.title = "Compute " + cellName(i, j);
          (function (ci, cj, cell) {
            cell.addEventListener("click", function () { jumpToCell(ci, cj); });
          })(i, j, td);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      return table;
    }

    function render(opts) {
      opts = opts || {};
      var d = dims();
      var highlight = { line: [], cell: null };
      var cur = isDone() ? null : currentCell();
      if (cur) {
        for (var k = 0; k < d.n; k++) {
          highlight.line.push("A:" + cur.i + ":" + k);
          highlight.line.push("B:" + k + ":" + cur.j);
        }
        if (state.termIndex > 0) {
          var lastK = state.termIndex - 1;
          highlight.cell = "A:" + cur.i + ":" + lastK;
        }
      }
      stage.innerHTML = "";
      stage.appendChild(matrixTable(state.A, "A", true, highlight));
      var times = document.createElement("span");
      times.className = "matrix-mult-op";
      times.textContent = "×";
      stage.appendChild(times);
      var bHighlight = { line: highlight.line, cell: null };
      if (cur && state.termIndex > 0) bHighlight.cell = "B:" + (state.termIndex - 1) + ":" + cur.j;
      stage.appendChild(matrixTable(state.B, "B", true, bHighlight));
      var equals = document.createElement("span");
      equals.className = "matrix-mult-op";
      equals.textContent = "=";
      stage.appendChild(equals);
      stage.appendChild(resultTable(highlight));

      if (opts.keepFocus) {
        var inputs = stage.querySelectorAll("input");
        inputs.forEach(function (input) {
          if (input.getAttribute("aria-label") ===
              opts.keepFocus.name + " row " + (opts.keepFocus.i + 1) + " column " + (opts.keepFocus.j + 1)) {
            input.focus();
            input.select();
          }
        });
      }

      if (isDone()) {
        explain.textContent = "Done. Every cell of C = AB is computed. Change an entry, a size, or a preset to step through another multiplication.";
        stepBtn.disabled = true;
        return;
      }
      stepBtn.disabled = false;
      var cell = computeCell(state.A, state.B, cur.i, cur.j);
      var parts = [];
      cell.terms.forEach(function (term, idx) {
        var text = formatNumber(term.a) + "·" + formatNumber(term.b);
        if (idx < state.termIndex) text += " = " + formatNumber(term.product);
        parts.push(text);
      });
      var line = cellName(cur.i, cur.j) + " = " + parts.join(" + ");
      if (state.termIndex === 0) {
        line += " — press Step to multiply the first pair.";
      } else if (state.termIndex < d.n) {
        line += " — running sum: " + formatNumber(cell.terms[state.termIndex - 1].runningSum) + ".";
      } else {
        line += " = " + formatNumber(cell.sum) + ".";
      }
      explain.textContent = line;
    }

    rebuildSizeSelectors();
    render();
  }

  var core = {
    multiply: multiply,
    computeCell: computeCell,
    formatNumber: formatNumber,
    PRESETS: PRESETS
  };

  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiMatrixMultiplication = core;

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll("[data-matrix-multiplication]").forEach(initStepper);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
