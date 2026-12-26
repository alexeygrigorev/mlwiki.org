/* MLWiki decision table explorer.
 * Dependency-free. One reusable component: an editable decision table
 * (alternatives x states of nature) that recomputes the classic
 * decision-under-uncertainty criteria live: Max Min, Max Max, Laplace,
 * Hurwicz and Min Max Regret. Hurwicz follows the convention of the
 * Hurwicz's Index page: alpha is the coefficient of pessimism and the
 * score is alpha * min + (1 - alpha) * max.
 * The core is exported when this file is loaded in Node so the numbers
 * can be checked against an independent implementation.
 */
(function (global) {
  "use strict";

  var EPS = 1e-9;

  function rowMin(row) { return Math.min.apply(null, row); }
  function rowMax(row) { return Math.max.apply(null, row); }
  function rowAvg(row) {
    var s = 0;
    row.forEach(function (v) { s += v; });
    return s / row.length;
  }
  function colMaxes(matrix) {
    var out = [];
    for (var j = 0; j < matrix[0].length; j++) {
      var best = -Infinity;
      matrix.forEach(function (r) { if (r[j] > best) best = r[j]; });
      out.push(best);
    }
    return out;
  }
  function regretMatrix(matrix) {
    var cm = colMaxes(matrix);
    return matrix.map(function (r) {
      return r.map(function (v, j) { return cm[j] - v; });
    });
  }
  function hurwiczValue(row, alpha) {
    return alpha * rowMin(row) + (1 - alpha) * rowMax(row);
  }

  function analyze(matrix, alpha) {
    var regrets = regretMatrix(matrix);
    var rows = matrix.map(function (r, i) {
      return {
        min: rowMin(r),
        max: rowMax(r),
        avg: rowAvg(r),
        hurwicz: hurwiczValue(r, alpha),
        maxRegret: rowMax(regrets[i])
      };
    });
    function argbest(key, minimize) {
      var best = 0;
      rows.forEach(function (r, i) {
        if (minimize ? r[key] < rows[best][key] - EPS
                     : r[key] > rows[best][key] + EPS) best = i;
      });
      return best;
    }
    return {
      rows: rows,
      regrets: regrets,
      choices: {
        maxmin: argbest("min", false),
        maxmax: argbest("max", false),
        laplace: argbest("avg", false),
        hurwicz: argbest("hurwicz", false),
        regret: argbest("maxRegret", true)
      }
    };
  }

  var core = {
    rowMin: rowMin, rowMax: rowMax, rowAvg: rowAvg,
    colMaxes: colMaxes, regretMatrix: regretMatrix,
    hurwiczValue: hurwiczValue, analyze: analyze
  };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  if (typeof document === "undefined") return;

  function fmt(x) {
    return String(Math.round(x * 100) / 100);
  }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var CRITERIA = [
    ["maxmin", "Max Min"],
    ["maxmax", "Max Max"],
    ["laplace", "Laplace"],
    ["hurwicz", "Hurwicz"],
    ["regret", "Min Max Regret"]
  ];

  function init(section) {
    var cfg = JSON.parse(section.getAttribute("data-config"));
    var labels = cfg.rows.slice();
    var states = cfg.cols.slice();
    var cells = cfg.cells.map(function (r) { return r.slice(); });
    var alpha = typeof cfg.alpha === "number" ? cfg.alpha : 0.5;
    var focus = cfg.focus || null;

    var mount = section.querySelector(".dt-mount");
    var out = section.querySelector(".dt-out");

    function renderTable() {
      var h = "<table><thead><tr><th></th>";
      states.forEach(function (s, j) {
        h += '<th><input class="dt-state" data-c="' + j + '" type="text" value="' +
             esc(s) + '" size="4"></th>';
      });
      h += "</tr></thead><tbody>";
      labels.forEach(function (lab, i) {
        h += '<tr><th><input class="dt-label" data-r="' + i + '" type="text" value="' +
             esc(lab) + '" size="4"></th>';
        cells[i].forEach(function (v, j) {
          h += '<td><input class="dt-cell" data-r="' + i + '" data-c="' + j +
               '" type="number" step="any" value="' + v + '"></td>';
        });
        h += "</tr>";
      });
      h += "</tbody></table>";
      h += '<p><button type="button" class="dt-add-row">Add alternative</button> ' +
           '<button type="button" class="dt-add-col">Add state</button> ' +
           '<button type="button" class="dt-del-row">Remove last alternative</button> ' +
           '<button type="button" class="dt-del-col">Remove last state</button></p>';
      h += '<label>Hurwicz &alpha; (coefficient of pessimism) ' +
           '<input class="dt-alpha" type="range" min="0" max="1" step="0.05" value="' +
           alpha + '"> <span class="dt-alpha-v">' + fmt(alpha) + "</span></label>";
      mount.innerHTML = h;
    }

    function renderResults() {
      var res = analyze(cells, alpha);
      var keys = { maxmin: "min", maxmax: "max", laplace: "avg", hurwicz: "hurwicz", regret: "maxRegret" };
      var h = "<table><thead><tr><th></th><th>min</th><th>max</th>" +
              "<th>Laplace (average)</th><th>Hurwicz</th><th>max regret</th></tr></thead><tbody>";
      labels.forEach(function (lab, i) {
        var r = res.rows[i];
        function cell(key, crit) {
          var cls = res.choices[crit] === i ? ' class="dt-best"' : "";
          return "<td" + cls + ">" + fmt(r[key]) + "</td>";
        }
        h += "<tr><th>" + esc(lab) + "</th>" +
             cell("min", "maxmin") + cell("max", "maxmax") + cell("avg", "laplace") +
             cell("hurwicz", "hurwicz") + cell("maxRegret", "regret") + "</tr>";
      });
      h += "</tbody></table><ul>";
      CRITERIA.forEach(function (c) {
        var i = res.choices[c[0]];
        var line = c[1] + ": " + labels[i] + " (" + fmt(res.rows[i][keys[c[0]]]) + ")";
        h += focus === c[0] ? "<li><strong>" + esc(line) + "</strong></li>"
                            : "<li>" + esc(line) + "</li>";
      });
      h += "</ul>";
      h += "<details><summary>Regret table</summary><table><thead><tr><th></th>";
      states.forEach(function (s) { h += "<th>" + esc(s) + "</th>"; });
      h += "<th>max</th></tr></thead><tbody>";
      labels.forEach(function (lab, i) {
        h += "<tr><th>" + esc(lab) + "</th>";
        res.regrets[i].forEach(function (v) { h += "<td>" + fmt(v) + "</td>"; });
        h += "<td>" + fmt(res.rows[i].maxRegret) + "</td></tr>";
      });
      h += "</tbody></table></details>";
      out.innerHTML = h;
    }

    section.addEventListener("input", function (ev) {
      var t = ev.target;
      if (t.classList.contains("dt-cell")) {
        var v = parseFloat(t.value);
        cells[+t.getAttribute("data-r")][+t.getAttribute("data-c")] = isNaN(v) ? 0 : v;
        renderResults();
      } else if (t.classList.contains("dt-label")) {
        labels[+t.getAttribute("data-r")] = t.value;
        renderResults();
      } else if (t.classList.contains("dt-state")) {
        states[+t.getAttribute("data-c")] = t.value;
        renderResults();
      } else if (t.classList.contains("dt-alpha")) {
        alpha = parseFloat(t.value);
        section.querySelector(".dt-alpha-v").textContent = fmt(alpha);
        renderResults();
      }
    });

    section.addEventListener("click", function (ev) {
      var t = ev.target;
      if (t.classList.contains("dt-add-row")) {
        labels.push("a" + (labels.length + 1));
        cells.push(states.map(function () { return 0; }));
      } else if (t.classList.contains("dt-add-col")) {
        states.push("e" + (states.length + 1));
        cells.forEach(function (r) { r.push(0); });
      } else if (t.classList.contains("dt-del-row")) {
        if (labels.length <= 1) return;
        labels.pop(); cells.pop();
      } else if (t.classList.contains("dt-del-col")) {
        if (states.length <= 1) return;
        states.pop();
        cells.forEach(function (r) { r.pop(); });
      } else {
        return;
      }
      renderTable();
      renderResults();
    });

    renderTable();
    renderResults();
  }

  document.querySelectorAll("[data-decision-table]").forEach(init);
})(typeof window !== "undefined" ? window : this);
