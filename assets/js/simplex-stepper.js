/* MLWiki simplex stepper.
 * Dependency-free. The solver core is exported when this file is loaded
 * in Node so the published iterations can be checked against
 * scipy.optimize.linprog.
 *
 * Problem class: maximize c.x subject to A x <= b, x >= 0, with b >= 0
 * (the initial slack basis is feasible; Phase I is out of scope and is
 * reported, not silently mishandled). Pivoting uses Bland's rule, so
 * degenerate problems terminate.
 */
(function (global) {
  "use strict";

  var EPS = 1e-9;
  var MAX_ITER = 100;

  var PRESETS = [
    {
      id: "wyndor",
      name: "Wyndor Glass Co. (2 variables, 3 constraints)",
      c: [3, 5],
      A: [[1, 0], [0, 2], [3, 2]],
      b: [4, 12, 18]
    },
    {
      id: "mix3",
      name: "Product mix (3 variables, 3 constraints)",
      c: [3, 2, 4],
      A: [[1, 1, 1], [2, 1, 3], [1, 2, 0]],
      b: [10, 15, 8]
    },
    {
      id: "twores",
      name: "Two products, two resources (2 variables, 2 constraints)",
      c: [40, 30],
      A: [[1, 2], [2, 1]],
      b: [12, 16]
    }
  ];

  function varName(n, j) {
    return j < n ? "x" + (j + 1) : "s" + (j - n + 1);
  }

  function snapshot(T, basis, n, m, entering, leaving, note) {
    var x = [];
    var i, j;
    for (j = 0; j < n; j++) x.push(0);
    for (i = 0; i < m; i++) {
      if (basis[i] < n) x[basis[i]] = T[i][n + m];
    }
    return {
      tableau: T.map(function (row) { return row.slice(); }),
      basis: basis.slice(),
      entering: entering,
      leaving: leaving,
      solution: x,
      objective: T[m][n + m],
      note: note || ""
    };
  }

  /* Solve max c.x, A x <= b, x >= 0. Returns {status, steps, solution, objective}.
   * status: "optimal" | "unbounded" | "phase1" | "iteration-limit" */
  function solveLP(c, A, b) {
    var n = c.length;
    var m = b.length;
    var i, j;
    for (i = 0; i < m; i++) {
      if (b[i] < -EPS) {
        return { status: "phase1", steps: [], solution: null, objective: null };
      }
    }
    var width = n + m + 1;
    var rhs = n + m;
    var T = [];
    for (i = 0; i < m; i++) {
      var row = [];
      for (j = 0; j < width; j++) row.push(0);
      for (j = 0; j < n; j++) row[j] = A[i][j];
      row[n + i] = 1;
      row[rhs] = b[i];
      T.push(row);
    }
    var obj = [];
    for (j = 0; j < width; j++) obj.push(0);
    for (j = 0; j < n; j++) obj[j] = -c[j];
    T.push(obj);
    var basis = [];
    for (i = 0; i < m; i++) basis.push(n + i);

    var steps = [snapshot(T, basis, n, m, null, null, "initial tableau")];
    var status = "iteration-limit";
    var unboundedEntering = null;

    for (var iter = 0; iter < MAX_ITER; iter++) {
      // Bland's rule: smallest-index column with negative objective coefficient.
      var entering = -1;
      for (j = 0; j < n + m; j++) {
        if (T[m][j] < -EPS) { entering = j; break; }
      }
      if (entering === -1) { status = "optimal"; break; }
      // Ratio test; ties broken by smallest basic-variable index (Bland).
      var leaveRow = -1;
      var bestRatio = Infinity;
      for (i = 0; i < m; i++) {
        if (T[i][entering] > EPS) {
          var ratio = T[i][rhs] / T[i][entering];
          if (ratio < bestRatio - EPS ||
              (Math.abs(ratio - bestRatio) <= EPS && basis[i] < basis[leaveRow])) {
            bestRatio = ratio;
            leaveRow = i;
          }
        }
      }
      if (leaveRow === -1) {
        status = "unbounded";
        unboundedEntering = entering;
        break;
      }
      var leaving = basis[leaveRow];
      var pivot = T[leaveRow][entering];
      for (j = 0; j < width; j++) T[leaveRow][j] /= pivot;
      for (var r = 0; r <= m; r++) {
        if (r === leaveRow) continue;
        var factor = T[r][entering];
        if (factor !== 0) {
          for (j = 0; j < width; j++) T[r][j] -= factor * T[leaveRow][j];
        }
      }
      basis[leaveRow] = entering;
      steps.push(snapshot(T, basis, n, m, entering, leaving,
        varName(n, entering) + " enters, " + varName(n, leaving) + " leaves"));
    }

    var last = steps[steps.length - 1];
    return {
      status: status,
      steps: steps,
      solution: status === "optimal" ? last.solution : null,
      objective: status === "optimal" ? last.objective : null,
      unboundedEntering: unboundedEntering
    };
  }

  var api = { solveLP: solveLP, PRESETS: PRESETS, varName: varName };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.MLWikiSimplex = api;

  /* ---------------- Browser UI ---------------- */
  if (typeof document === "undefined") return;

  function fmt(x) {
    if (Math.abs(x) < 5e-13) x = 0;
    if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
    return String(parseFloat(x.toFixed(4)));
  }

  var CSS = [
    ".mlsx{border:1px solid #bbb;padding:12px;margin:12px 0;overflow-x:auto}",
    ".mlsx table{border-collapse:collapse;margin:8px 0}",
    ".mlsx th,.mlsx td{border:1px solid #ccc;padding:2px 8px;text-align:right;font-size:90%}",
    ".mlsx td.pivot{background:#ffe08a;font-weight:bold}",
    ".mlsx tr.objrow td{border-top:2px solid #888}",
    ".mlsx input[type=number]{width:64px}",
    ".mlsx .mlsx-status{margin:8px 0;font-weight:bold}",
    ".mlsx button{margin-right:6px}",
    ".mlsx label{margin-right:4px}"
  ].join("\n");

  function el(tag, text) {
    var e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function buildStepper(root) {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var state = {
      n: 2, m: 3,
      c: [3, 5], A: [[1, 0], [0, 2], [3, 2]], b: [4, 12, 18],
      result: null, step: 0
    };

    var presetRow = el("div");
    presetRow.appendChild(el("label", "Preset: "));
    var presetSel = el("select");
    PRESETS.forEach(function (p, idx) {
      var o = el("option", p.name);
      o.value = String(idx);
      presetSel.appendChild(o);
    });
    var custom = el("option", "Custom");
    custom.value = "custom";
    presetSel.appendChild(custom);
    presetRow.appendChild(presetSel);

    var dimRow = el("div");
    dimRow.appendChild(el("label", "Variables: "));
    var nSel = el("select");
    [2, 3].forEach(function (v) {
      var o = el("option", String(v)); o.value = String(v); nSel.appendChild(o);
    });
    dimRow.appendChild(nSel);
    dimRow.appendChild(el("label", " Constraints: "));
    var mSel = el("select");
    [2, 3, 4].forEach(function (v) {
      var o = el("option", String(v)); o.value = String(v); mSel.appendChild(o);
    });
    dimRow.appendChild(mSel);

    var gridBox = el("div");
    var btnRow = el("div");
    var solveBtn = el("button", "Solve");
    var prevBtn = el("button", "◀ Prev step");
    var nextBtn = el("button", "Next step ▶");
    btnRow.appendChild(solveBtn);
    btnRow.appendChild(prevBtn);
    btnRow.appendChild(nextBtn);
    var stepLabel = el("span");
    btnRow.appendChild(stepLabel);
    var statusBox = el("div");
    statusBox.className = "mlsx-status";
    var tableBox = el("div");

    root.appendChild(presetRow);
    root.appendChild(dimRow);
    root.appendChild(gridBox);
    root.appendChild(btnRow);
    root.appendChild(statusBox);
    root.appendChild(tableBox);

    function resize(n, m) {
      var c = [], A = [], b = [], i, j;
      for (j = 0; j < n; j++) c.push(state.c[j] !== undefined ? state.c[j] : 1);
      for (i = 0; i < m; i++) {
        var row = [];
        for (j = 0; j < n; j++) {
          row.push(state.A[i] && state.A[i][j] !== undefined ? state.A[i][j] : (i === j ? 1 : 0));
        }
        A.push(row);
        b.push(state.b[i] !== undefined ? state.b[i] : 1);
      }
      state.n = n; state.m = m; state.c = c; state.A = A; state.b = b;
      buildGrid();
    }

    function numInput(val, onchange) {
      var inp = document.createElement("input");
      inp.type = "number";
      inp.step = "any";
      inp.value = String(val);
      inp.addEventListener("change", function () {
        var v = parseFloat(inp.value);
        onchange(isNaN(v) ? 0 : v);
        presetSel.value = "custom";
      });
      return inp;
    }

    function buildGrid() {
      gridBox.innerHTML = "";
      var t = el("table");
      var head = el("tr");
      head.appendChild(el("th", ""));
      var j, i;
      for (j = 0; j < state.n; j++) head.appendChild(el("th", "x" + (j + 1)));
      head.appendChild(el("th", "≤"));
      t.appendChild(head);
      var objRow = el("tr");
      objRow.appendChild(el("td", "max z ="));
      for (j = 0; j < state.n; j++) {
        var td = el("td");
        (function (jj) {
          td.appendChild(numInput(state.c[jj], function (v) { state.c[jj] = v; }));
        })(j);
        objRow.appendChild(td);
      }
      objRow.appendChild(el("td", ""));
      t.appendChild(objRow);
      for (i = 0; i < state.m; i++) {
        var tr = el("tr");
        tr.appendChild(el("td", "constraint " + (i + 1)));
        for (j = 0; j < state.n; j++) {
          var td2 = el("td");
          (function (ii, jj) {
            td2.appendChild(numInput(state.A[ii][jj], function (v) { state.A[ii][jj] = v; }));
          })(i, j);
          tr.appendChild(td2);
        }
        var tdb = el("td");
        (function (ii) {
          tdb.appendChild(numInput(state.b[ii], function (v) { state.b[ii] = v; }));
        })(i);
        tr.appendChild(tdb);
        t.appendChild(tr);
      }
      gridBox.appendChild(t);
    }

    function renderStep() {
      var res = state.result;
      tableBox.innerHTML = "";
      if (!res) { statusBox.textContent = "Press Solve to run the simplex method."; stepLabel.textContent = ""; return; }
      if (res.status === "phase1") {
        statusBox.textContent = "A right-hand side is negative: the slack basis is not feasible, so this problem needs Phase I, which this stepper does not cover.";
        stepLabel.textContent = "";
        return;
      }
      var s = res.steps[state.step];
      var n = state.n, m = state.m, width = n + m + 1;
      stepLabel.textContent = " Step " + state.step + " of " + (res.steps.length - 1);
      var lines = [];
      if (state.step === 0) lines.push("Initial tableau.");
      else lines.push("Pivot: " + s.note + ".");
      lines.push("Current solution: x = (" + s.solution.map(fmt).join(", ") + "), z = " + fmt(s.objective) + ".");
      if (res.status === "optimal" && state.step === res.steps.length - 1) {
        lines.push("Optimal — no negative coefficient remains in the objective row.");
      }
      if (res.status === "unbounded") {
        lines.push("The problem is unbounded: " + varName(n, res.unboundedEntering) +
          " can increase without limit (its column has no positive entry), so z grows without bound.");
      }
      if (res.status === "iteration-limit") lines.push("Stopped at the iteration limit.");
      statusBox.textContent = lines.join(" ");

      var t = el("table");
      var head = el("tr");
      head.appendChild(el("th", "Basis"));
      var j, i;
      for (j = 0; j < n + m; j++) head.appendChild(el("th", varName(n, j)));
      head.appendChild(el("th", "RHS"));
      t.appendChild(head);
      // The pivot that PRODUCED the next step is highlighted while viewing this one;
      // on the current step we highlight the pivot that produced it.
      var pivotRow = -1, pivotCol = -1;
      if (state.step < res.steps.length - 1) {
        var nxt = res.steps[state.step + 1];
        pivotCol = nxt.entering;
        for (i = 0; i < m; i++) if (s.basis[i] === nxt.leaving) pivotRow = i;
      }
      for (i = 0; i <= m; i++) {
        var tr = el("tr");
        if (i === m) tr.className = "objrow";
        tr.appendChild(el("td", i === m ? "z" : varName(n, s.basis[i])));
        for (j = 0; j < width; j++) {
          var td = el("td", fmt(s.tableau[i][j]));
          if (i === pivotRow && j === pivotCol) td.className = "pivot";
          tr.appendChild(td);
        }
        t.appendChild(tr);
      }
      tableBox.appendChild(t);
      prevBtn.disabled = state.step === 0;
      nextBtn.disabled = state.step >= res.steps.length - 1;
    }

    presetSel.addEventListener("change", function () {
      if (presetSel.value === "custom") return;
      var p = PRESETS[parseInt(presetSel.value, 10)];
      state.c = p.c.slice();
      state.A = p.A.map(function (r) { return r.slice(); });
      state.b = p.b.slice();
      state.n = p.c.length;
      state.m = p.b.length;
      nSel.value = String(state.n);
      mSel.value = String(state.m);
      buildGrid();
      state.result = null;
      renderStep();
    });
    nSel.addEventListener("change", function () { resize(parseInt(nSel.value, 10), state.m); state.result = null; renderStep(); });
    mSel.addEventListener("change", function () { resize(state.n, parseInt(mSel.value, 10)); state.result = null; renderStep(); });
    solveBtn.addEventListener("click", function () {
      state.result = solveLP(state.c, state.A, state.b);
      state.step = 0;
      renderStep();
    });
    prevBtn.addEventListener("click", function () { if (state.step > 0) { state.step--; renderStep(); } });
    nextBtn.addEventListener("click", function () {
      if (state.result && state.step < state.result.steps.length - 1) { state.step++; renderStep(); }
    });

    nSel.value = String(state.n);
    mSel.value = String(state.m);
    buildGrid();
    state.result = solveLP(state.c, state.A, state.b);
    state.step = 0;
    renderStep();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var mounts = document.querySelectorAll(".mlwiki-simplex-stepper");
    for (var i = 0; i < mounts.length; i++) buildStepper(mounts[i]);
  });
})(typeof window !== "undefined" ? window : globalThis);
