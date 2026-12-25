/* MLWiki evaluation metrics explorer.
 * Dependency-free. The core is exported when this file is loaded in Node
 * so the published calculations can be checked against reference values.
 */
(function (global) {
  "use strict";

  function ratio(num, den) {
    return den === 0 ? null : num / den;
  }

  function confusionMetrics(tp, fp, fn, tn) {
    var total = tp + fp + fn + tn;
    var precision = ratio(tp, tp + fp);
    var recall = ratio(tp, tp + fn);
    var specificity = ratio(tn, tn + fp);
    var f1 = null;
    if (precision !== null && recall !== null && precision + recall > 0) {
      f1 = 2 * precision * recall / (precision + recall);
    }
    var balancedAccuracy = null;
    if (recall !== null && specificity !== null) {
      balancedAccuracy = (recall + specificity) / 2;
    }
    return {
      total: total,
      accuracy: ratio(tp + tn, total),
      precision: precision,
      recall: recall,
      specificity: specificity,
      fpr: ratio(fp, fp + tn),
      f1: f1,
      balancedAccuracy: balancedAccuracy
    };
  }

  function expectedCost(tp, fp, fn, tn, costFp, costFn) {
    var total = tp + fp + fn + tn;
    var cost = fp * costFp + fn * costFn;
    return {
      totalCost: cost,
      costPerCase: ratio(cost, total),
      costPer1000: ratio(cost * 1000, total)
    };
  }

  /* Fixed scored dataset: the 20 examples of the ROC_Analysis page,
   * Example 2 — 8 positive, 12 negative. label 1 = positive. */
  var ROC_DATA = [
    { score: 0.92, label: 1 }, { score: 0.90, label: 1 },
    { score: 0.88, label: 1 }, { score: 0.85, label: 0 },
    { score: 0.82, label: 1 }, { score: 0.79, label: 1 },
    { score: 0.75, label: 0 }, { score: 0.73, label: 1 },
    { score: 0.72, label: 1 }, { score: 0.70, label: 0 },
    { score: 0.60, label: 0 }, { score: 0.59, label: 0 },
    { score: 0.58, label: 0 }, { score: 0.53, label: 0 },
    { score: 0.52, label: 1 }, { score: 0.40, label: 0 },
    { score: 0.33, label: 0 }, { score: 0.32, label: 0 },
    { score: 0.24, label: 0 }, { score: 0.18, label: 0 }
  ];

  function countsAtThreshold(data, threshold) {
    var tp = 0, fp = 0, fn = 0, tn = 0;
    data.forEach(function (d) {
      var predicted = d.score >= threshold ? 1 : 0;
      if (predicted === 1 && d.label === 1) tp++;
      else if (predicted === 1) fp++;
      else if (d.label === 1) fn++;
      else tn++;
    });
    return { tp: tp, fp: fp, fn: fn, tn: tn };
  }

  function rocPoints(data) {
    var thresholds = [Infinity];
    var seen = {};
    data.forEach(function (d) {
      if (!seen[d.score]) { seen[d.score] = true; thresholds.push(d.score); }
    });
    thresholds.sort(function (a, b) { return b - a; });
    thresholds.push(-Infinity);
    return thresholds.map(function (t) {
      var c = countsAtThreshold(data, t);
      var m = confusionMetrics(c.tp, c.fp, c.fn, c.tn);
      return {
        threshold: t,
        fpr: m.fpr === null ? 0 : m.fpr,
        tpr: m.recall === null ? 0 : m.recall,
        tp: c.tp, fp: c.fp, fn: c.fn, tn: c.tn
      };
    });
  }

  function aucTrapezoid(points) {
    var area = 0;
    for (var i = 1; i < points.length; i++) {
      var dx = points[i].fpr - points[i - 1].fpr;
      area += dx * (points[i].tpr + points[i - 1].tpr) / 2;
    }
    return area;
  }

  function rocAuc(data) {
    return aucTrapezoid(rocPoints(data));
  }

  function thresholdMetrics(data, threshold) {
    var c = countsAtThreshold(data, threshold);
    var m = confusionMetrics(c.tp, c.fp, c.fn, c.tn);
    m.tp = c.tp; m.fp = c.fp; m.fn = c.fn; m.tn = c.tn;
    m.tpr = m.recall;
    return m;
  }

  function dcg(grades, k) {
    var n = Math.min(k === undefined ? grades.length : k, grades.length);
    var sum = 0;
    for (var i = 0; i < n; i++) {
      sum += (Math.pow(2, grades[i]) - 1) / Math.log2(i + 2);
    }
    return sum;
  }

  function ndcg(grades, k) {
    var kk = k === undefined ? grades.length : k;
    var ideal = grades.slice().sort(function (a, b) { return b - a; });
    var d = dcg(grades, kk);
    var id = dcg(ideal, kk);
    return { dcg: d, idcg: id, ndcg: id === 0 ? 0 : d / id, k: Math.min(kk, grades.length) };
  }

  function ndcgReport(grades) {
    return { full: ndcg(grades), at5: ndcg(grades, 5) };
  }

  function parseGrades(text) {
    var parts = String(text).split(",");
    var grades = parts.map(function (p) { return Number(p.trim()); });
    if (grades.length === 0 || grades.some(function (g) { return !isFinite(g) || g < 0; })) {
      throw new Error("Grades must be a comma-separated list of numbers, 0 or more.");
    }
    return grades;
  }

  function formatNumber(value) {
    if (value === null || value === undefined) return "—";
    if (!isFinite(value)) return String(value);
    if (value === 0) return "0";
    var abs = Math.abs(value);
    if (abs >= 0.0001 && abs < 1000000) return Number(value.toPrecision(10)).toString();
    return value.toExponential(6);
  }

  /* ---------- browser wiring ---------- */

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function renderRows(container, rows) {
    container.innerHTML = "";
    var list = el("dl", "metrics-results");
    rows.forEach(function (row) {
      list.appendChild(el("dt", null, row[0]));
      list.appendChild(el("dd", null, formatNumber(row[1])));
    });
    container.appendChild(list);
  }

  function initConfusion(root, config) {
    var output = root.querySelector(".metrics-output");
    var errorHost = root.querySelector(".metrics-error");
    function read(name) {
      var input = root.querySelector('[name="' + name + '"]');
      var v = Number(input.value);
      if (!isFinite(v) || v < 0) throw new Error(name.toUpperCase() + " must be a number, 0 or more.");
      return v;
    }
    function update() {
      errorHost.textContent = "";
      try {
        var tp = read("tp"), fp = read("fp"), fn = read("fn"), tn = read("tn");
        var m = confusionMetrics(tp, fp, fn, tn);
        var rows = [
          ["Total N", m.total], ["Accuracy", m.accuracy], ["Precision", m.precision],
          ["Recall (sensitivity)", m.recall], ["Specificity", m.specificity],
          ["F1", m.f1], ["Balanced accuracy", m.balancedAccuracy]
        ];
        if (config.cost) {
          var cfp = read("cost_fp"), cfn = read("cost_fn");
          var c = expectedCost(tp, fp, fn, tn, cfp, cfn);
          rows.push(["Total cost", c.totalCost]);
          rows.push(["Expected cost per case", c.costPerCase]);
          rows.push(["Expected cost per 1000 cases", c.costPer1000]);
        }
        renderRows(output, rows);
      } catch (error) {
        output.innerHTML = "";
        errorHost.textContent = error.message;
      }
    }
    root.querySelectorAll("input").forEach(function (i) { i.addEventListener("input", update); });
    root.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); update(); });
    update();
  }

  function initRoc(root, config) {
    var output = root.querySelector(".metrics-output");
    var slider = root.querySelector('[name="threshold"]');
    var thrOut = root.querySelector(".metrics-threshold-value");
    var svg = root.querySelector(".metrics-roc-svg");
    var points = rocPoints(ROC_DATA);
    var auc = aucTrapezoid(points);
    var NS = "http://www.w3.org/2000/svg";
    var W = 260, PAD = 28;
    function X(fpr) { return PAD + fpr * (W - PAD - 6); }
    function Y(tpr) { return (W - PAD) - tpr * (W - PAD - 6); }
    function line(pointsAttr, stroke, dash) {
      var p = document.createElementNS(NS, "polyline");
      p.setAttribute("points", pointsAttr);
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", stroke);
      p.setAttribute("stroke-width", "2");
      if (dash) p.setAttribute("stroke-dasharray", dash);
      return p;
    }
    var curve = points.map(function (p) { return X(p.fpr) + "," + Y(p.tpr); }).join(" ");
    svg.appendChild(line("28,232 254,6", "#999", "4 4"));
    svg.appendChild(line(curve, "#2563eb", null));
    var dot = document.createElementNS(NS, "circle");
    dot.setAttribute("r", "5"); dot.setAttribute("fill", "#dc2626");
    svg.appendChild(dot);
    function update() {
      var t = Number(slider.value);
      thrOut.textContent = formatNumber(t);
      var m = thresholdMetrics(ROC_DATA, t);
      dot.setAttribute("cx", X(m.fpr || 0));
      dot.setAttribute("cy", Y(m.tpr || 0));
      renderRows(output, [
        ["Threshold", t], ["TP", m.tp], ["FP", m.fp], ["FN", m.fn], ["TN", m.tn],
        ["TPR (recall)", m.tpr], ["FPR", m.fpr], ["Precision", m.precision],
        ["Accuracy", m.accuracy], ["AUC (all thresholds)", auc]
      ]);
    }
    slider.addEventListener("input", update);
    update();
  }

  function initNdcg(root, config) {
    var output = root.querySelector(".metrics-output");
    var errorHost = root.querySelector(".metrics-error");
    var input = root.querySelector('[name="grades"]');
    function update() {
      errorHost.textContent = "";
      try {
        var grades = parseGrades(input.value);
        var r = ndcgReport(grades);
        renderRows(output, [
          ["DCG (full list)", r.full.dcg], ["IDCG (full list)", r.full.idcg], ["NDCG (full list)", r.full.ndcg],
          ["DCG@5", r.at5.dcg], ["IDCG@5", r.at5.idcg], ["NDCG@5", r.at5.ndcg]
        ]);
      } catch (error) {
        output.innerHTML = "";
        errorHost.textContent = error.message;
      }
    }
    input.addEventListener("input", update);
    root.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); update(); });
    update();
  }

  function initExplorer(root) {
    var config = JSON.parse(root.getAttribute("data-config") || "{}");
    if (config.mode === "confusion") initConfusion(root, config);
    else if (config.mode === "roc") initRoc(root, config);
    else if (config.mode === "ndcg") initNdcg(root, config);
  }

  var core = {
    confusionMetrics: confusionMetrics,
    expectedCost: expectedCost,
    ROC_DATA: ROC_DATA,
    countsAtThreshold: countsAtThreshold,
    rocPoints: rocPoints,
    aucTrapezoid: aucTrapezoid,
    rocAuc: rocAuc,
    thresholdMetrics: thresholdMetrics,
    dcg: dcg,
    ndcg: ndcg,
    ndcgReport: ndcgReport,
    parseGrades: parseGrades,
    formatNumber: formatNumber
  };

  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiMetricsExplorer = core;

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll("[data-metrics-explorer]").forEach(initExplorer);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
