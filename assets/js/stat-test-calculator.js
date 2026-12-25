/* MLWiki statistical test calculators.
 * Dependency-free. The core is exported when this file is loaded in Node
 * so the published calculations can be checked against scipy.stats.
 *
 * Tail probabilities:
 * - t and F: regularized incomplete beta.
 * - chi-squared: regularized incomplete gamma (upper tail Q).
 */
(function (global) {
  "use strict";

  var EPS = 1e-14;

  function clampProbability(x) {
    if (x < 0) return 0;
    if (x > 1) return 1;
    return x;
  }

  function logGamma(z) {
    var coefficients = [
      0.99999999999980993,
      676.5203681218851,
      -1259.1392167224028,
      771.32342877765313,
      -176.61502916214059,
      12.507343278686905,
      -0.13857109526572012,
      9.9843695780195716e-6,
      1.5056327351493116e-7
    ];
    if (z < 0.5) {
      return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    }
    z -= 1;
    var x = coefficients[0];
    for (var i = 1; i < coefficients.length; i++) {
      x += coefficients[i] / (z + i);
    }
    var t = z + coefficients.length - 1.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function betaContinuedFraction(a, b, x) {
    var maxIterations = 300;
    var qab = a + b;
    var qap = a + 1;
    var qam = a - 1;
    var c = 1;
    var d = 1 - qab * x / qap;
    if (Math.abs(d) < 1e-300) d = 1e-300;
    d = 1 / d;
    var h = d;
    for (var m = 1; m <= maxIterations; m++) {
      var m2 = 2 * m;
      var aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d;
      if (Math.abs(d) < 1e-300) d = 1e-300;
      c = 1 + aa / c;
      if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d;
      h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d;
      if (Math.abs(d) < 1e-300) d = 1e-300;
      c = 1 + aa / c;
      if (Math.abs(c) < 1e-300) c = 1e-300;
      d = 1 / d;
      var delta = d * c;
      h *= delta;
      if (Math.abs(delta - 1) < 3e-14) break;
    }
    return h;
  }

  function regularizedBeta(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var bt = Math.exp(
      logGamma(a + b) - logGamma(a) - logGamma(b) +
      a * Math.log(x) + b * Math.log(1 - x)
    );
    if (x < (a + 1) / (a + b + 2)) {
      return clampProbability(bt * betaContinuedFraction(a, b, x) / a);
    }
    return clampProbability(1 - bt * betaContinuedFraction(b, a, 1 - x) / b);
  }

  function gammaSeries(a, x) {
    var sum = 1 / a;
    var term = sum;
    for (var n = 1; n <= 1000; n++) {
      term *= x / (a + n);
      sum += term;
      if (Math.abs(term) < Math.abs(sum) * EPS) break;
    }
    return sum * Math.exp(-x + a * Math.log(x) - logGamma(a));
  }

  function gammaContinuedFraction(a, x) {
    var tiny = 1e-300;
    var b = x + 1 - a;
    var c = 1 / tiny;
    var d = 1 / b;
    var h = d;
    for (var i = 1; i <= 1000; i++) {
      var an = -i * (i - a);
      b += 2;
      d = an * d + b;
      if (Math.abs(d) < tiny) d = tiny;
      c = b + an / c;
      if (Math.abs(c) < tiny) c = tiny;
      d = 1 / d;
      var delta = d * c;
      h *= delta;
      if (Math.abs(delta - 1) < EPS) break;
    }
    return Math.exp(-x + a * Math.log(x) - logGamma(a)) * h;
  }

  function regularizedGammaP(a, x) {
    if (a <= 0 || x < 0) return NaN;
    if (x === 0) return 0;
    if (x < a + 1) return clampProbability(gammaSeries(a, x));
    return clampProbability(1 - gammaContinuedFraction(a, x));
  }

  function regularizedGammaQ(a, x) {
    if (a <= 0 || x < 0) return NaN;
    if (x === 0) return 1;
    if (x < a + 1) return clampProbability(1 - gammaSeries(a, x));
    return clampProbability(gammaContinuedFraction(a, x));
  }

  /* Two-sided p-value for a t statistic. */
  function tTwoSidedP(t, df) {
    if (!isFinite(t)) return 0;
    var x = df / (df + t * t);
    return regularizedBeta(x, df / 2, 0.5);
  }

  /* Upper-tail p-value for an F statistic. */
  function fUpperP(f, df1, df2) {
    if (!isFinite(f)) return 0;
    if (f <= 0) return 1;
    var x = df2 / (df2 + df1 * f);
    return regularizedBeta(x, df2 / 2, df1 / 2);
  }

  /* Upper-tail p-value for a chi-squared statistic. */
  function chiSquareUpperP(x, df) {
    if (x <= 0) return 1;
    return regularizedGammaQ(df / 2, x / 2);
  }

  function mean(xs) {
    var s = 0;
    for (var i = 0; i < xs.length; i++) s += xs[i];
    return s / xs.length;
  }

  /* Sample variance, denominator n - 1. */
  function sampleVariance(xs, m) {
    var s = 0;
    for (var i = 0; i < xs.length; i++) {
      var d = xs[i] - m;
      s += d * d;
    }
    return s / (xs.length - 1);
  }

  function requireSample(xs, label) {
    if (!Array.isArray(xs) || xs.length < 2) {
      throw new Error(label + " needs at least two numbers.");
    }
    for (var i = 0; i < xs.length; i++) {
      if (!isFinite(xs[i])) throw new Error(label + " must be a comma-separated list of numbers.");
    }
  }

  var tests = {
    t1: {
      label: "One-sample t-test",
      fields: [
        { name: "sample", label: "Sample, separated by commas", type: "vector", def: "5.1, 4.9, 5.3, 4.7, 5.0, 5.2, 4.8, 5.1" },
        { name: "mu0", label: "Hypothesized mean μ₀", type: "number", def: 5 }
      ],
      calculate: function (v) {
        requireSample(v.sample, "Sample");
        var n = v.sample.length;
        var m = mean(v.sample);
        var variance = sampleVariance(v.sample, m);
        var s = Math.sqrt(variance);
        if (s === 0) throw new Error("Sample standard deviation is 0; the t statistic is undefined.");
        var t = (m - v.mu0) / (s / Math.sqrt(n));
        var df = n - 1;
        return {
          statistic: t,
          df: df,
          pValue: tTwoSidedP(t, df),
          rows: [
            { label: "Sample size n", value: n },
            { label: "Sample mean x̄", value: m },
            { label: "Sample standard deviation s", value: s },
            { label: "t", value: t },
            { label: "df", value: df },
            { label: "p-value (two-sided)", value: tTwoSidedP(t, df) }
          ]
        };
      }
    },

    t2: {
      label: "Two-sample t-test (Welch)",
      fields: [
        { name: "sample1", label: "Sample 1, separated by commas", type: "vector", def: "23, 25, 21, 24, 26, 22, 27, 20" },
        { name: "sample2", label: "Sample 2, separated by commas", type: "vector", def: "19, 21, 18, 22, 20, 17, 23, 19" }
      ],
      calculate: function (v) {
        requireSample(v.sample1, "Sample 1");
        requireSample(v.sample2, "Sample 2");
        var n1 = v.sample1.length;
        var n2 = v.sample2.length;
        var m1 = mean(v.sample1);
        var m2 = mean(v.sample2);
        var var1 = sampleVariance(v.sample1, m1);
        var var2 = sampleVariance(v.sample2, m2);
        var a = var1 / n1;
        var b = var2 / n2;
        if (a + b === 0) throw new Error("Both sample variances are 0; the t statistic is undefined.");
        var t = (m1 - m2) / Math.sqrt(a + b);
        var df = (a + b) * (a + b) / (a * a / (n1 - 1) + b * b / (n2 - 1));
        return {
          statistic: t,
          df: df,
          pValue: tTwoSidedP(t, df),
          rows: [
            { label: "Mean of sample 1", value: m1 },
            { label: "Mean of sample 2", value: m2 },
            { label: "t", value: t },
            { label: "df (Welch–Satterthwaite)", value: df },
            { label: "p-value (two-sided)", value: tTwoSidedP(t, df) }
          ]
        };
      }
    },

    paired: {
      label: "Paired t-test",
      fields: [
        { name: "sample1", label: "Sample 1 (before), separated by commas", type: "vector", def: "210, 195, 220, 205, 198, 215, 202, 190" },
        { name: "sample2", label: "Sample 2 (after), separated by commas", type: "vector", def: "198, 190, 208, 197, 191, 204, 196, 185" }
      ],
      calculate: function (v) {
        requireSample(v.sample1, "Sample 1");
        requireSample(v.sample2, "Sample 2");
        if (v.sample1.length !== v.sample2.length) {
          throw new Error("Paired samples must have the same length.");
        }
        var diffs = [];
        for (var i = 0; i < v.sample1.length; i++) diffs.push(v.sample1[i] - v.sample2[i]);
        var n = diffs.length;
        var md = mean(diffs);
        var sd = Math.sqrt(sampleVariance(diffs, md));
        if (sd === 0) throw new Error("The differences have standard deviation 0; the t statistic is undefined.");
        var t = md / (sd / Math.sqrt(n));
        var df = n - 1;
        return {
          statistic: t,
          df: df,
          pValue: tTwoSidedP(t, df),
          differences: diffs,
          rows: [
            { label: "Differences d", value: diffs, format: "vector" },
            { label: "Mean difference d̄", value: md },
            { label: "Standard deviation of differences s_d", value: sd },
            { label: "t", value: t },
            { label: "df", value: df },
            { label: "p-value (two-sided)", value: tTwoSidedP(t, df) }
          ]
        };
      }
    },

    chi2ind: {
      label: "Chi-squared test of independence",
      fields: [
        { name: "table", label: "Contingency table: one row per line, counts separated by commas", type: "rows", def: "30, 20, 10\n15, 25, 20" }
      ],
      calculate: function (v) {
        var table = v.table;
        if (!Array.isArray(table) || table.length < 2) {
          throw new Error("The table needs at least two rows.");
        }
        var cols = table[0].length;
        if (cols < 2) throw new Error("The table needs at least two columns.");
        var r, c;
        for (r = 0; r < table.length; r++) {
          if (table[r].length !== cols) throw new Error("All rows of the table must have the same number of counts.");
          for (c = 0; c < cols; c++) {
            if (!isFinite(table[r][c]) || table[r][c] < 0) {
              throw new Error("Counts must be nonnegative numbers.");
            }
          }
        }
        var rowTotals = [];
        var colTotals = [];
        var total = 0;
        for (c = 0; c < cols; c++) colTotals.push(0);
        for (r = 0; r < table.length; r++) {
          var rt = 0;
          for (c = 0; c < cols; c++) {
            rt += table[r][c];
            colTotals[c] += table[r][c];
          }
          rowTotals.push(rt);
          total += rt;
        }
        if (total === 0) throw new Error("The table total is 0.");
        var expected = [];
        var chi2 = 0;
        for (r = 0; r < table.length; r++) {
          var row = [];
          for (c = 0; c < cols; c++) {
            var e = rowTotals[r] * colTotals[c] / total;
            if (e === 0) throw new Error("An expected count is 0; the chi-squared statistic is undefined.");
            row.push(e);
            var d = table[r][c] - e;
            chi2 += d * d / e;
          }
          expected.push(row);
        }
        var df = (table.length - 1) * (cols - 1);
        return {
          statistic: chi2,
          df: df,
          pValue: chiSquareUpperP(chi2, df),
          expected: expected,
          rows: [
            { label: "Expected counts", value: expected, format: "table" },
            { label: "χ²", value: chi2 },
            { label: "df", value: df },
            { label: "p-value", value: chiSquareUpperP(chi2, df) }
          ]
        };
      }
    },

    chi2gof: {
      label: "Chi-squared goodness of fit test",
      fields: [
        { name: "observed", label: "Observed counts, separated by commas", type: "vector", def: "45, 30, 25" },
        { name: "probabilities", label: "Expected probabilities, separated by commas", type: "vector", def: "0.5, 0.3, 0.2" }
      ],
      calculate: function (v) {
        var obs = v.observed;
        var probs = v.probabilities;
        if (!Array.isArray(obs) || obs.length < 2) {
          throw new Error("Use at least two categories.");
        }
        if (obs.length !== probs.length) {
          throw new Error("Observed counts and expected probabilities must have the same length.");
        }
        var total = 0;
        var psum = 0;
        var i;
        for (i = 0; i < obs.length; i++) {
          if (!isFinite(obs[i]) || obs[i] < 0) throw new Error("Observed counts must be nonnegative numbers.");
          if (!isFinite(probs[i]) || probs[i] <= 0 || probs[i] > 1) {
            throw new Error("Each expected probability must be greater than 0 and at most 1.");
          }
          total += obs[i];
          psum += probs[i];
        }
        if (total === 0) throw new Error("The observed counts sum to 0.");
        if (Math.abs(psum - 1) > 1e-6) throw new Error("Expected probabilities must sum to 1.");
        var expected = [];
        var chi2 = 0;
        for (i = 0; i < obs.length; i++) {
          var e = total * probs[i];
          expected.push(e);
          var d = obs[i] - e;
          chi2 += d * d / e;
        }
        var df = obs.length - 1;
        return {
          statistic: chi2,
          df: df,
          pValue: chiSquareUpperP(chi2, df),
          expected: expected,
          rows: [
            { label: "Expected counts", value: expected, format: "vector" },
            { label: "χ²", value: chi2 },
            { label: "df", value: df },
            { label: "p-value", value: chiSquareUpperP(chi2, df) }
          ]
        };
      }
    },

    anova1: {
      label: "One-way ANOVA",
      fields: [
        { name: "groups", label: "Groups (2 to 4): one group per line, values separated by commas", type: "rows", def: "23, 25, 21, 24, 26\n19, 21, 18, 22, 20\n27, 28, 25, 29, 26" }
      ],
      calculate: function (v) {
        var groups = v.groups;
        if (!Array.isArray(groups) || groups.length < 2 || groups.length > 4) {
          throw new Error("Use between 2 and 4 groups.");
        }
        var g;
        for (g = 0; g < groups.length; g++) requireSample(groups[g], "Group " + (g + 1));
        var k = groups.length;
        var groupMeans = [];
        var totalN = 0;
        var grandSum = 0;
        for (g = 0; g < k; g++) {
          groupMeans.push(mean(groups[g]));
          totalN += groups[g].length;
          for (var i = 0; i < groups[g].length; i++) grandSum += groups[g][i];
        }
        var grandMean = grandSum / totalN;
        var ssb = 0;
        var ssw = 0;
        for (g = 0; g < k; g++) {
          var dm = groupMeans[g] - grandMean;
          ssb += groups[g].length * dm * dm;
          for (var j = 0; j < groups[g].length; j++) {
            var dw = groups[g][j] - groupMeans[g];
            ssw += dw * dw;
          }
        }
        var dfBetween = k - 1;
        var dfWithin = totalN - k;
        if (ssw === 0) throw new Error("Within-group sum of squares is 0; the F statistic is undefined.");
        var f = (ssb / dfBetween) / (ssw / dfWithin);
        return {
          statistic: f,
          df: [dfBetween, dfWithin],
          pValue: fUpperP(f, dfBetween, dfWithin),
          ssb: ssb,
          ssw: ssw,
          rows: [
            { label: "Group means", value: groupMeans, format: "vector" },
            { label: "SSB (between groups)", value: ssb },
            { label: "SSW (within groups)", value: ssw },
            { label: "F", value: f },
            { label: "df", value: dfBetween + ", " + dfWithin, format: "text" },
            { label: "p-value", value: fUpperP(f, dfBetween, dfWithin) }
          ]
        };
      }
    }
  };

  function parseVector(text) {
    return String(text).split(",").map(function (part) {
      return Number(part.trim());
    });
  }

  function parseRows(text) {
    return String(text).split(/[\n;]+/).map(function (line) {
      return line.trim();
    }).filter(function (line) {
      return line.length > 0;
    }).map(parseVector);
  }

  function readField(field, raw) {
    if (field.type === "vector") {
      var values = parseVector(raw);
      if (values.some(function (x) { return !isFinite(x); })) {
        throw new Error(field.label + " must be a comma-separated list of numbers.");
      }
      return values;
    }
    if (field.type === "rows") {
      var rows = parseRows(raw);
      rows.forEach(function (row) {
        if (row.some(function (x) { return !isFinite(x); })) {
          throw new Error(field.label + " must contain only numbers separated by commas.");
        }
      });
      return rows;
    }
    var value = Number(raw);
    if (!isFinite(value)) throw new Error(field.label + " must be a number.");
    return value;
  }

  function calculate(mode, values) {
    var schema = tests[mode];
    if (!schema) throw new Error("Unknown test mode: " + mode);
    return schema.calculate(values);
  }

  function formatNumber(value) {
    if (Array.isArray(value)) return value.map(formatNumber).join(", ");
    if (!isFinite(value)) return String(value);
    if (value === 0) return "0";
    var abs = Math.abs(value);
    if (abs >= 0.0001 && abs < 1000000) {
      return Number(value.toPrecision(10)).toString();
    }
    return value.toExponential(6);
  }

  function fieldInput(field, value) {
    var wrapper = document.createElement("label");
    wrapper.className = "stat-test-field";
    var span = document.createElement("span");
    span.textContent = field.label;
    wrapper.appendChild(span);
    var input;
    if (field.type === "rows") {
      input = document.createElement("textarea");
      input.rows = 4;
    } else {
      input = document.createElement("input");
      input.inputMode = "decimal";
      if (field.type === "number") input.step = "any";
    }
    input.name = field.name;
    input.value = value !== undefined ? value : field.def;
    wrapper.appendChild(input);
    return wrapper;
  }

  function renderResult(container, result) {
    container.innerHTML = "";
    var list = document.createElement("dl");
    list.className = "stat-test-results";
    result.rows.forEach(function (row) {
      var dt = document.createElement("dt");
      dt.textContent = row.label;
      var dd = document.createElement("dd");
      if (row.format === "table") {
        dd.textContent = row.value.map(function (r) { return formatNumber(r); }).join(" ; ");
      } else if (row.format === "text") {
        dd.textContent = row.value;
      } else {
        dd.textContent = formatNumber(row.value);
      }
      list.appendChild(dt);
      list.appendChild(dd);
    });
    container.appendChild(list);
  }

  function initCalculator(root) {
    var config = JSON.parse(root.getAttribute("data-config") || "{}");
    var fieldsHost = root.querySelector(".stat-test-fields");
    var output = root.querySelector(".stat-test-output");
    var errorHost = root.querySelector(".stat-test-error");
    var form = root.querySelector("form");
    var schema = tests[config.mode];
    if (!schema) return;
    var defaults = config.defaults || {};
    schema.fields.forEach(function (field) {
      fieldsHost.appendChild(fieldInput(field, defaults[field.name]));
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      errorHost.textContent = "";
      try {
        var values = {};
        var inputs = fieldsHost.querySelectorAll("input, textarea");
        var byName = {};
        inputs.forEach(function (input) { byName[input.name] = input.value; });
        schema.fields.forEach(function (field) {
          values[field.name] = readField(field, byName[field.name]);
        });
        renderResult(output, calculate(config.mode, values));
      } catch (error) {
        output.innerHTML = "";
        errorHost.textContent = error.message;
      }
    });
  }

  var core = {
    tests: tests,
    calculate: calculate,
    logGamma: logGamma,
    regularizedBeta: regularizedBeta,
    regularizedGammaP: regularizedGammaP,
    regularizedGammaQ: regularizedGammaQ,
    tTwoSidedP: tTwoSidedP,
    fUpperP: fUpperP,
    chiSquareUpperP: chiSquareUpperP,
    formatNumber: formatNumber
  };

  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiStatTests = core;

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll("[data-stat-test-calculator]").forEach(initCalculator);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
