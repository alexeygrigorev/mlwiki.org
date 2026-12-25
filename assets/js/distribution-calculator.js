/* MLWiki distribution calculators.
 * Dependency-free. The core is exported when this file is loaded in Node
 * so the published calculations can be checked against reference values.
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

  function logChoose(n, k) {
    if (k < 0 || k > n) return -Infinity;
    k = Math.min(k, n - k);
    return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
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
      return bt * betaContinuedFraction(a, b, x) / a;
    }
    return 1 - bt * betaContinuedFraction(b, a, 1 - x) / b;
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

  function erf(x) {
    var sign = x < 0 ? -1 : 1;
    return sign * regularizedGammaP(0.5, x * x);
  }

  function normalCdf(x, mean, sd) {
    return clampProbability(0.5 * (1 + erf((x - mean) / (sd * Math.SQRT2))));
  }

  function discreteResult(pmf, cdf, mean, variance, valueLabel) {
    return {
      rows: [
        { label: valueLabel || "P(X = x)", value: pmf },
        { label: "P(X \u2264 x)", value: cdf },
        { label: "P(X > x)", value: 1 - cdf }
      ],
      mean: mean,
      variance: variance
    };
  }

  function continuousResult(pdf, cdf, mean, variance) {
    return {
      rows: [
        { label: "f(x)", value: pdf },
        { label: "P(X \u2264 x)", value: cdf },
        { label: "P(X > x)", value: 1 - cdf }
      ],
      mean: mean,
      variance: variance
    };
  }

  function binomialPmf(n, p, k) {
    if (k < 0 || k > n || Math.floor(k) !== k) return 0;
    if (p === 0) return k === 0 ? 1 : 0;
    if (p === 1) return k === n ? 1 : 0;
    return Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }

  function binomialCdf(n, p, k) {
    k = Math.floor(k);
    if (k < 0) return 0;
    if (k >= n) return 1;
    if (p === 0) return 1;
    if (p === 1) return 0;
    return clampProbability(regularizedBeta(1 - p, n - k, k + 1));
  }

  function poissonPmf(lambda, k) {
    if (k < 0 || Math.floor(k) !== k) return 0;
    return Math.exp(k * Math.log(lambda) - lambda - logGamma(k + 1));
  }

  function logBeta(a, b) {
    return logGamma(a) + logGamma(b) - logGamma(a + b);
  }

  function gammaFunction(z) {
    return Math.exp(logGamma(z));
  }

  /* Riemann zeta for s > 1: direct sum plus an Euler-Maclaurin tail. */
  function zeta(s) {
    var n = 10000;
    var sum = 0;
    for (var k = 1; k <= n; k++) sum += Math.pow(k, -s);
    sum += Math.pow(n, 1 - s) / (s - 1) - 0.5 * Math.pow(n, -s) +
      (s / 12) * Math.pow(n, -s - 1);
    return sum;
  }

  function generalizedHarmonic(n, s) {
    if (n < 1) return 0;
    if (n <= 200000) {
      var sum = 0;
      for (var k = 1; k <= n; k++) sum += Math.pow(k, -s);
      return sum;
    }
    return zeta(s) - (Math.pow(n, 1 - s) / (s - 1) - 0.5 * Math.pow(n, -s));
  }

  /* log of the standard normal CDF; the asymptotic form keeps the
   * inverse Gaussian CDF finite where Phi itself underflows. */
  function logNormalCdf(z) {
    if (z < -8) {
      var t = -z;
      var series = 1 - 1 / (t * t) + 3 / (t * t * t * t) - 15 / Math.pow(t, 6);
      return -0.5 * z * z - Math.log(t) - 0.5 * Math.log(2 * Math.PI) + Math.log(series);
    }
    return Math.log(normalCdf(z, 0, 1));
  }

  var calculators = {
    bernoulli: {
      label: "Bernoulli",
      fields: [
        { name: "p", label: "Success probability p", type: "probability", def: 0.5 }
      ],
      x: { label: "Value x (0 or 1)", type: "integer", min: 0, max: 1, def: 1 },
      calculate: function (v) {
        var pmf = v.x === 1 ? v.p : v.x === 0 ? 1 - v.p : 0;
        var cdf = v.x < 0 ? 0 : v.x < 1 ? 1 - v.p : 1;
        return discreteResult(pmf, cdf, v.p, v.p * (1 - v.p));
      }
    },

    binomial: {
      label: "Binomial",
      fields: [
        { name: "n", label: "Trials n", type: "count", def: 10 },
        { name: "p", label: "Success probability p", type: "probability", def: 0.5 }
      ],
      x: { label: "Successes x", type: "integer", def: 3 },
      calculate: function (v) {
        return discreteResult(
          binomialPmf(v.n, v.p, v.x),
          binomialCdf(v.n, v.p, v.x),
          v.n * v.p,
          v.n * v.p * (1 - v.p)
        );
      }
    },

    geometric: {
      label: "Geometric (trials until first success)",
      fields: [
        { name: "p", label: "Success probability p", type: "probabilityExclusive", def: 1 / 6 }
      ],
      x: { label: "Trial of first success x", type: "integer", min: 1, def: 3 },
      calculate: function (v) {
        var pmf = v.x >= 1 ? Math.pow(1 - v.p, v.x - 1) * v.p : 0;
        var cdf = v.x >= 1 ? 1 - Math.pow(1 - v.p, Math.floor(v.x)) : 0;
        return discreteResult(pmf, cdf, 1 / v.p, (1 - v.p) / (v.p * v.p));
      }
    },

    hypergeometric: {
      label: "Hypergeometric",
      fields: [
        { name: "population", label: "Population size N", type: "count", def: 50 },
        { name: "successes", label: "Successes in population K", type: "count", def: 20 },
        { name: "draws", label: "Draws n", type: "count", def: 5 }
      ],
      x: { label: "Successes drawn x", type: "integer", min: 0, def: 3 },
      validate: function (v) {
        if (v.successes > v.population) return "K cannot exceed N.";
        if (v.draws > v.population) return "n cannot exceed N.";
        return null;
      },
      calculate: function (v) {
        var lo = Math.max(0, v.draws - (v.population - v.successes));
        var hi = Math.min(v.draws, v.successes);
        var pmf = 0;
        var cdf = 0;
        for (var k = lo; k <= hi; k++) {
          var term = Math.exp(
            logChoose(v.successes, k) +
            logChoose(v.population - v.successes, v.draws - k) -
            logChoose(v.population, v.draws)
          );
          if (k === v.x) pmf = term;
          if (k <= v.x) cdf += term;
        }
        var mean = v.draws * v.successes / v.population;
        var variance = mean * (1 - v.successes / v.population) *
          (v.population - v.draws) / (v.population - 1);
        if (v.population === 1) variance = 0;
        return discreteResult(pmf, clampProbability(cdf), mean, variance);
      }
    },

    negativeBinomial: {
      label: "Negative binomial (trials until r successes)",
      fields: [
        { name: "r", label: "Target successes r", type: "count", def: 4 },
        { name: "p", label: "Success probability p", type: "probabilityExclusive", def: 0.5 }
      ],
      x: { label: "Total trials x", type: "integer", min: 1, def: 6 },
      calculate: function (v) {
        var pmf = 0;
        if (v.x >= v.r) {
          pmf = Math.exp(
            logChoose(v.x - 1, v.r - 1) +
            v.r * Math.log(v.p) + (v.x - v.r) * Math.log(1 - v.p)
          );
        }
        var cdf = v.x < v.r ? 0 : regularizedBeta(v.p, v.r, Math.floor(v.x) - v.r + 1);
        return discreteResult(pmf, cdf, v.r / v.p, v.r * (1 - v.p) / (v.p * v.p));
      }
    },

    exponential: {
      label: "Exponential",
      fields: [
        { name: "lambda", label: "Rate \u03bb", type: "positive", def: 0.5 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var pdf = v.x >= 0 ? v.lambda * Math.exp(-v.lambda * v.x) : 0;
        var cdf = v.x >= 0 ? 1 - Math.exp(-v.lambda * v.x) : 0;
        return continuousResult(pdf, cdf, 1 / v.lambda, 1 / (v.lambda * v.lambda));
      }
    },

    normal: {
      label: "Normal",
      fields: [
        { name: "mean", label: "Mean \u03bc", type: "number", def: 0 },
        { name: "sd", label: "Standard deviation \u03c3", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var z = (v.x - v.mean) / v.sd;
        var pdf = Math.exp(-0.5 * z * z) / (v.sd * Math.sqrt(2 * Math.PI));
        return continuousResult(pdf, normalCdf(v.x, v.mean, v.sd), v.mean, v.sd * v.sd);
      }
    },

    poisson: {
      label: "Poisson",
      fields: [
        { name: "lambda", label: "Rate \u03bb", type: "positive", def: 4 }
      ],
      x: { label: "Count x", type: "integer", min: 0, def: 3 },
      calculate: function (v) {
        var cdf = v.x < 0 ? 0 : 1 - regularizedGammaP(Math.floor(v.x) + 1, v.lambda);
        return discreteResult(poissonPmf(v.lambda, v.x), cdf, v.lambda, v.lambda);
      }
    },

    uniform: {
      label: "Uniform (continuous)",
      fields: [
        { name: "a", label: "Lower bound a", type: "number", def: 0 },
        { name: "b", label: "Upper bound b", type: "number", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 0.25 },
      validate: function (v) {
        return v.b > v.a ? null : "b must be greater than a.";
      },
      calculate: function (v) {
        var width = v.b - v.a;
        var pdf = v.x >= v.a && v.x <= v.b ? 1 / width : 0;
        var cdf = v.x < v.a ? 0 : v.x >= v.b ? 1 : (v.x - v.a) / width;
        return continuousResult(pdf, cdf, (v.a + v.b) / 2, width * width / 12);
      }
    },

    studentT: {
      label: "Student t",
      fields: [
        { name: "df", label: "Degrees of freedom df", type: "positive", def: 10 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var df = v.df;
        var pdf = Math.exp(
          logGamma((df + 1) / 2) - logGamma(df / 2) -
          0.5 * Math.log(df * Math.PI) -
          ((df + 1) / 2) * Math.log(1 + v.x * v.x / df)
        );
        var xb = df / (df + v.x * v.x);
        var ib = regularizedBeta(xb, df / 2, 0.5);
        var cdf = v.x === 0 ? 0.5 : v.x > 0 ? 1 - 0.5 * ib : 0.5 * ib;
        var variance = df > 2 ? df / (df - 2) : Infinity;
        return continuousResult(pdf, cdf, 0, variance);
      }
    },

    chiSquare: {
      label: "Chi-squared",
      fields: [
        { name: "df", label: "Degrees of freedom df", type: "positive", def: 4 }
      ],
      x: { label: "Value x", type: "number", def: 5 },
      calculate: function (v) {
        var k = v.df;
        var pdf = 0;
        if (v.x > 0) {
          pdf = Math.exp(
            (k / 2 - 1) * Math.log(v.x) - v.x / 2 -
            (k / 2) * Math.log(2) - logGamma(k / 2)
          );
        } else if (v.x === 0) {
          pdf = k < 2 ? Infinity : k === 2 ? 0.5 : 0;
        }
        var cdf = v.x <= 0 ? 0 : regularizedGammaP(k / 2, v.x / 2);
        return continuousResult(pdf, cdf, k, 2 * k);
      }
    },

    multinomial: {
      label: "Multinomial",
      fields: [
        { name: "n", label: "Trials n", type: "count", def: 10 },
        { name: "probabilities", label: "Probabilities p\u2081, p\u2082, \u2026", type: "vector", def: "0.166667, 0.166667, 0.666666" },
        { name: "counts", label: "Counts x\u2081, x\u2082, \u2026", type: "vector", def: "2, 3, 5" }
      ],
      x: null,
      validate: function (v) {
        if (v.probabilities.length !== v.counts.length) return "Probabilities and counts must have the same length.";
        if (v.probabilities.length < 2) return "Use at least two categories.";
        var ps = 0;
        var cs = 0;
        for (var i = 0; i < v.probabilities.length; i++) {
          if (v.probabilities[i] < 0 || v.probabilities[i] > 1) return "Each probability must be between 0 and 1.";
          if (!isInteger(v.counts[i]) || v.counts[i] < 0) return "Counts must be nonnegative integers.";
          ps += v.probabilities[i];
          cs += v.counts[i];
        }
        if (Math.abs(ps - 1) > 1e-6) return "Probabilities must sum to 1.";
        if (cs !== v.n) return "Counts must sum to n.";
        return null;
      },
      calculate: function (v) {
        var logP = logGamma(v.n + 1);
        var marginalCdfs = [];
        var means = [];
        var variances = [];
        for (var i = 0; i < v.probabilities.length; i++) {
          logP -= logGamma(v.counts[i] + 1);
          if (v.counts[i] > 0) {
            if (v.probabilities[i] === 0) logP = -Infinity;
            else logP += v.counts[i] * Math.log(v.probabilities[i]);
          }
          marginalCdfs.push(binomialCdf(v.n, v.probabilities[i], v.counts[i]));
          means.push(v.n * v.probabilities[i]);
          variances.push(v.n * v.probabilities[i] * (1 - v.probabilities[i]));
        }
        return {
          rows: [
            { label: "P(X\u2081 = x\u2081, \u2026)", value: Math.exp(logP) },
            { label: "Marginal P(X\u1d62 \u2264 x\u1d62), by category", value: marginalCdfs, format: "vector" }
          ],
          mean: means,
          variance: variances,
          meanLabel: "Means by category",
          varianceLabel: "Variances by category",
          note: "A joint CDF has no standard closed form; the marginal CDFs above use the binomial distribution of each count."
        };
      }
    },

    gamma: {
      label: "Gamma",
      fields: [
        { name: "k", label: "Shape k", type: "positive", def: 2 },
        { name: "theta", label: "Scale \u03b8", type: "positive", def: 2 }
      ],
      x: { label: "Value x", type: "number", def: 4 },
      calculate: function (v) {
        var pdf = 0;
        if (v.x > 0) {
          pdf = Math.exp((v.k - 1) * Math.log(v.x) - v.x / v.theta - logGamma(v.k) - v.k * Math.log(v.theta));
        } else if (v.x === 0) {
          pdf = v.k < 1 ? Infinity : v.k === 1 ? 1 / v.theta : 0;
        }
        var cdf = v.x <= 0 ? 0 : regularizedGammaP(v.k, v.x / v.theta);
        return continuousResult(pdf, cdf, v.k * v.theta, v.k * v.theta * v.theta);
      }
    },

    lognormal: {
      label: "Log-normal",
      fields: [
        { name: "mu", label: "Mean of ln X, \u03bc", type: "number", def: 0 },
        { name: "sigma", label: "Standard deviation of ln X, \u03c3", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var pdf = 0;
        var cdf = 0;
        if (v.x > 0) {
          var z = (Math.log(v.x) - v.mu) / v.sigma;
          pdf = Math.exp(-0.5 * z * z) / (v.x * v.sigma * Math.sqrt(2 * Math.PI));
          cdf = normalCdf(Math.log(v.x), v.mu, v.sigma);
        }
        var mean = Math.exp(v.mu + v.sigma * v.sigma / 2);
        var variance = (Math.exp(v.sigma * v.sigma) - 1) * Math.exp(2 * v.mu + v.sigma * v.sigma);
        return continuousResult(pdf, cdf, mean, variance);
      }
    },

    beta: {
      label: "Beta",
      fields: [
        { name: "alpha", label: "Shape \u03b1", type: "positive", def: 2 },
        { name: "beta", label: "Shape \u03b2", type: "positive", def: 5 }
      ],
      x: { label: "Value x", type: "number", def: 0.3 },
      calculate: function (v) {
        var pdf = 0;
        if (v.x > 0 && v.x < 1) {
          pdf = Math.exp((v.alpha - 1) * Math.log(v.x) + (v.beta - 1) * Math.log(1 - v.x) - logBeta(v.alpha, v.beta));
        } else if (v.x === 0) {
          pdf = v.alpha < 1 ? Infinity : v.alpha === 1 ? v.beta : 0;
        } else if (v.x === 1) {
          pdf = v.beta < 1 ? Infinity : v.beta === 1 ? v.alpha : 0;
        }
        var cdf = regularizedBeta(v.x, v.alpha, v.beta);
        var mean = v.alpha / (v.alpha + v.beta);
        var variance = v.alpha * v.beta / (Math.pow(v.alpha + v.beta, 2) * (v.alpha + v.beta + 1));
        return continuousResult(pdf, cdf, mean, variance);
      }
    },

    weibull: {
      label: "Weibull",
      fields: [
        { name: "lambda", label: "Scale \u03bb", type: "positive", def: 2 },
        { name: "k", label: "Shape k", type: "positive", def: 1.5 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var pdf = 0;
        var cdf = 0;
        if (v.x > 0) {
          var t = v.x / v.lambda;
          pdf = (v.k / v.lambda) * Math.pow(t, v.k - 1) * Math.exp(-Math.pow(t, v.k));
          cdf = 1 - Math.exp(-Math.pow(t, v.k));
        } else if (v.x === 0) {
          pdf = v.k < 1 ? Infinity : v.k === 1 ? 1 / v.lambda : 0;
        }
        var g1 = gammaFunction(1 + 1 / v.k);
        var g2 = gammaFunction(1 + 2 / v.k);
        return continuousResult(pdf, cdf, v.lambda * g1, v.lambda * v.lambda * (g2 - g1 * g1));
      }
    },

    pareto: {
      label: "Pareto",
      fields: [
        { name: "xm", label: "Minimum value x\u2098", type: "positive", def: 1 },
        { name: "alpha", label: "Shape \u03b1", type: "positive", def: 2 }
      ],
      x: { label: "Value x", type: "number", def: 2 },
      calculate: function (v) {
        var pdf = 0;
        var cdf = 0;
        if (v.x >= v.xm) {
          pdf = v.alpha * Math.pow(v.xm, v.alpha) / Math.pow(v.x, v.alpha + 1);
          cdf = 1 - Math.pow(v.xm / v.x, v.alpha);
        }
        var mean = v.alpha > 1 ? v.alpha * v.xm / (v.alpha - 1) : "does not exist";
        var variance = v.alpha > 2
          ? v.alpha * v.xm * v.xm / (Math.pow(v.alpha - 1, 2) * (v.alpha - 2))
          : Infinity;
        var result = continuousResult(pdf, cdf, mean, variance);
        result.note = "The mean exists only for \u03b1 > 1 and the variance only for \u03b1 > 2; below that the variance is infinite.";
        return result;
      }
    },

    f: {
      label: "F",
      fields: [
        { name: "d1", label: "Degrees of freedom d\u2081", type: "positive", def: 5 },
        { name: "d2", label: "Degrees of freedom d\u2082", type: "positive", def: 10 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var pdf = 0;
        if (v.x > 0) {
          pdf = Math.exp(
            (v.d1 / 2) * Math.log(v.d1) + (v.d2 / 2) * Math.log(v.d2) +
            (v.d1 / 2 - 1) * Math.log(v.x) -
            ((v.d1 + v.d2) / 2) * Math.log(v.d1 * v.x + v.d2) -
            logBeta(v.d1 / 2, v.d2 / 2)
          );
        } else if (v.x === 0) {
          pdf = v.d1 < 2 ? Infinity : v.d1 === 2 ? 1 : 0;
        }
        var cdf = v.x <= 0 ? 0 : regularizedBeta(v.d1 * v.x / (v.d1 * v.x + v.d2), v.d1 / 2, v.d2 / 2);
        var mean = v.d2 > 2 ? v.d2 / (v.d2 - 2) : Infinity;
        var variance = v.d2 > 4
          ? 2 * v.d2 * v.d2 * (v.d1 + v.d2 - 2) / (v.d1 * Math.pow(v.d2 - 2, 2) * (v.d2 - 4))
          : Infinity;
        var result = continuousResult(pdf, cdf, mean, variance);
        result.note = "The mean exists only for d\u2082 > 2 and the variance only for d\u2082 > 4; below that they are infinite.";
        return result;
      }
    },

    cauchy: {
      label: "Cauchy",
      fields: [
        { name: "x0", label: "Location x\u2080", type: "number", def: 0 },
        { name: "gamma", label: "Scale \u03b3", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var t = (v.x - v.x0) / v.gamma;
        var pdf = 1 / (Math.PI * v.gamma * (1 + t * t));
        var cdf = 0.5 + Math.atan(t) / Math.PI;
        var result = continuousResult(pdf, cdf, "does not exist", "does not exist");
        result.note = "The Cauchy distribution has no mean and no variance: its tails fall off too slowly.";
        return result;
      }
    },

    laplace: {
      label: "Laplace",
      fields: [
        { name: "mu", label: "Location \u03bc", type: "number", def: 0 },
        { name: "b", label: "Scale b", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var pdf = Math.exp(-Math.abs(v.x - v.mu) / v.b) / (2 * v.b);
        var cdf = v.x < v.mu
          ? 0.5 * Math.exp((v.x - v.mu) / v.b)
          : 1 - 0.5 * Math.exp(-(v.x - v.mu) / v.b);
        return continuousResult(pdf, cdf, v.mu, 2 * v.b * v.b);
      }
    },

    gumbel: {
      label: "Gumbel (for maxima)",
      fields: [
        { name: "mu", label: "Location \u03bc", type: "number", def: 0 },
        { name: "beta", label: "Scale \u03b2", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 0 },
      calculate: function (v) {
        var z = (v.x - v.mu) / v.beta;
        var pdf = Math.exp(-z - Math.exp(-z)) / v.beta;
        var cdf = Math.exp(-Math.exp(-z));
        var mean = v.mu + v.beta * 0.5772156649015329;
        var variance = Math.PI * Math.PI * v.beta * v.beta / 6;
        return continuousResult(pdf, cdf, mean, variance);
      }
    },

    rayleigh: {
      label: "Rayleigh",
      fields: [
        { name: "sigma", label: "Scale \u03c3", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var pdf = 0;
        var cdf = 0;
        if (v.x >= 0) {
          var t = v.x / v.sigma;
          pdf = (v.x / (v.sigma * v.sigma)) * Math.exp(-0.5 * t * t);
          cdf = 1 - Math.exp(-0.5 * t * t);
        }
        var mean = v.sigma * Math.sqrt(Math.PI / 2);
        var variance = (4 - Math.PI) / 2 * v.sigma * v.sigma;
        return continuousResult(pdf, cdf, mean, variance);
      }
    },

    triangular: {
      label: "Triangular",
      fields: [
        { name: "a", label: "Lower limit a", type: "number", def: 0 },
        { name: "b", label: "Upper limit b", type: "number", def: 2 },
        { name: "c", label: "Mode c", type: "number", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 0.5 },
      validate: function (v) {
        if (v.b <= v.a) return "b must be greater than a.";
        if (v.c < v.a || v.c > v.b) return "The mode c must lie between a and b.";
        return null;
      },
      calculate: function (v) {
        var pdf = 0;
        var cdf = 0;
        if (v.x >= v.a && v.x <= v.b) {
          if (v.x === v.c) pdf = 2 / (v.b - v.a);
          else if (v.x < v.c) pdf = 2 * (v.x - v.a) / ((v.b - v.a) * (v.c - v.a));
          else pdf = 2 * (v.b - v.x) / ((v.b - v.a) * (v.b - v.c));
        }
        if (v.x >= v.b) cdf = 1;
        else if (v.x > v.a && v.x <= v.c && v.c > v.a) {
          cdf = (v.x - v.a) * (v.x - v.a) / ((v.b - v.a) * (v.c - v.a));
        } else if (v.x > v.c && v.x < v.b) {
          cdf = 1 - (v.b - v.x) * (v.b - v.x) / ((v.b - v.a) * (v.b - v.c));
        }
        var mean = (v.a + v.b + v.c) / 3;
        var variance = (v.a * v.a + v.b * v.b + v.c * v.c - v.a * v.b - v.a * v.c - v.b * v.c) / 18;
        return continuousResult(pdf, cdf, mean, variance);
      }
    },

    logistic: {
      label: "Logistic",
      fields: [
        { name: "mu", label: "Location \u03bc", type: "number", def: 0 },
        { name: "s", label: "Scale s", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var z = (v.x - v.mu) / v.s;
        var cdf = z >= 0 ? 1 / (1 + Math.exp(-z)) : Math.exp(z) / (1 + Math.exp(z));
        var pdf = cdf * (1 - cdf) / v.s;
        return continuousResult(pdf, cdf, v.mu, Math.PI * Math.PI * v.s * v.s / 3);
      }
    },

    zipf: {
      label: "Zipf",
      fields: [
        { name: "s", label: "Exponent s", type: "positive", def: 2 }
      ],
      x: { label: "Rank x", type: "integer", min: 1, def: 1 },
      validate: function (v) {
        return v.s > 1 ? null : "s must be greater than 1.";
      },
      calculate: function (v) {
        var zs = zeta(v.s);
        var pmf = Math.pow(v.x, -v.s) / zs;
        var cdf = clampProbability(generalizedHarmonic(Math.floor(v.x), v.s) / zs);
        var mean = v.s > 2 ? zeta(v.s - 1) / zs : "does not exist";
        var variance = "does not exist";
        if (v.s > 3) {
          var m = zeta(v.s - 1) / zs;
          variance = zeta(v.s - 2) / zs - m * m;
        }
        var result = discreteResult(pmf, cdf, mean, variance);
        result.note = "The mean exists only for s > 2 and the variance only for s > 3.";
        return result;
      }
    },

    erlang: {
      label: "Erlang",
      fields: [
        { name: "k", label: "Shape k (a positive integer)", type: "count", def: 3 },
        { name: "lambda", label: "Rate \u03bb", type: "positive", def: 1 }
      ],
      x: { label: "Value x", type: "number", def: 2 },
      calculate: function (v) {
        var pdf = 0;
        if (v.x > 0) {
          pdf = Math.exp(v.k * Math.log(v.lambda) + (v.k - 1) * Math.log(v.x) - v.lambda * v.x - logGamma(v.k));
        } else if (v.x === 0) {
          pdf = v.k === 1 ? v.lambda : 0;
        }
        var cdf = v.x <= 0 ? 0 : regularizedGammaP(v.k, v.lambda * v.x);
        return continuousResult(pdf, cdf, v.k / v.lambda, v.k / (v.lambda * v.lambda));
      }
    },

    inverseGaussian: {
      label: "Inverse Gaussian",
      fields: [
        { name: "mu", label: "Mean \u03bc", type: "positive", def: 1 },
        { name: "lambda", label: "Shape \u03bb", type: "positive", def: 2 }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      calculate: function (v) {
        var pdf = 0;
        var cdf = 0;
        if (v.x > 0) {
          pdf = Math.sqrt(v.lambda / (2 * Math.PI * Math.pow(v.x, 3))) *
            Math.exp(-v.lambda * Math.pow(v.x - v.mu, 2) / (2 * v.mu * v.mu * v.x));
          var r = Math.sqrt(v.lambda / v.x);
          cdf = clampProbability(
            normalCdf(r * (v.x / v.mu - 1), 0, 1) +
            Math.exp(2 * v.lambda / v.mu + logNormalCdf(-r * (v.x / v.mu + 1)))
          );
        }
        return continuousResult(pdf, cdf, v.mu, Math.pow(v.mu, 3) / v.lambda);
      }
    },

    categorical: {
      label: "Categorical",
      fields: [
        { name: "probabilities", label: "Probabilities p\u2081, p\u2082, \u2026", type: "vector", def: "0.5, 0.3, 0.2" }
      ],
      x: { label: "Category x (1, 2, \u2026)", type: "integer", min: 1, def: 1 },
      validate: function (v) {
        if (v.probabilities.length < 2) return "Use at least two categories.";
        var sum = 0;
        for (var i = 0; i < v.probabilities.length; i++) {
          if (v.probabilities[i] < 0 || v.probabilities[i] > 1) return "Each probability must be between 0 and 1.";
          sum += v.probabilities[i];
        }
        if (Math.abs(sum - 1) > 1e-6) return "Probabilities must sum to 1.";
        if (v.x > v.probabilities.length) return "Category x must be at most the number of categories.";
        return null;
      },
      calculate: function (v) {
        var pmf = v.probabilities[v.x - 1];
        var cdf = 0;
        for (var i = 0; i < v.x; i++) cdf += v.probabilities[i];
        var variances = v.probabilities.map(function (p) { return p * (1 - p); });
        return {
          rows: [
            { label: "P(X = x)", value: pmf },
            { label: "P(X \u2264 x)", value: cdf },
            { label: "P(X > x)", value: 1 - cdf }
          ],
          mean: v.probabilities.slice(),
          variance: variances,
          meanLabel: "Mean of the one-hot vector",
          varianceLabel: "Variances of the indicators"
        };
      }
    },

    betaBinomial: {
      label: "Beta-binomial",
      fields: [
        { name: "n", label: "Trials n", type: "count", def: 10 },
        { name: "alpha", label: "Beta shape \u03b1", type: "positive", def: 2 },
        { name: "beta", label: "Beta shape \u03b2", type: "positive", def: 2 }
      ],
      x: { label: "Successes x", type: "integer", min: 0, def: 5 },
      calculate: function (v) {
        function logPmf(k) {
          return logChoose(v.n, k) + logBeta(k + v.alpha, v.n - k + v.beta) - logBeta(v.alpha, v.beta);
        }
        var pmf = 0;
        var cdf = 0;
        if (v.x >= 0 && v.x <= v.n && Math.floor(v.x) === v.x) pmf = Math.exp(logPmf(v.x));
        var top = Math.min(Math.floor(v.x), v.n);
        for (var k = 0; k <= top; k++) cdf += Math.exp(logPmf(k));
        if (v.x < 0) cdf = 0;
        var mean = v.n * v.alpha / (v.alpha + v.beta);
        var variance = v.n * v.alpha * v.beta * (v.alpha + v.beta + v.n) /
          (Math.pow(v.alpha + v.beta, 2) * (v.alpha + v.beta + 1));
        return discreteResult(pmf, clampProbability(cdf), mean, variance);
      }
    },

    benford: {
      label: "Benford's law",
      fields: [],
      x: { label: "Leading digit x", type: "integer", min: 1, max: 9, def: 1 },
      calculate: function (v) {
        var pmf = Math.log10(1 + 1 / v.x);
        var cdf = 0;
        var mean = 0;
        var second = 0;
        for (var d = 1; d <= 9; d++) {
          var p = Math.log10(1 + 1 / d);
          if (d <= v.x) cdf += p;
          mean += d * p;
          second += d * d * p;
        }
        return discreteResult(pmf, cdf, mean, second - mean * mean, "P(D = x)");
      }
    },

    dirichlet: {
      label: "Dirichlet",
      fields: [
        { name: "alphas", label: "Parameters \u03b1\u2081, \u03b1\u2082, \u2026", type: "vector", def: "2, 2, 2" },
        { name: "point", label: "Point x\u2081, x\u2082, \u2026", type: "vector", def: "0.2, 0.3, 0.5" }
      ],
      x: null,
      validate: function (v) {
        if (v.alphas.length !== v.point.length) return "The point must have as many components as \u03b1.";
        if (v.alphas.length < 2) return "Use at least two components.";
        var sum = 0;
        for (var i = 0; i < v.alphas.length; i++) {
          if (v.alphas[i] <= 0) return "Each \u03b1 must be greater than 0.";
          if (v.point[i] < 0) return "Each component of the point must be nonnegative.";
          sum += v.point[i];
        }
        if (Math.abs(sum - 1) > 1e-6) return "The components of the point must sum to 1.";
        return null;
      },
      calculate: function (v) {
        var alpha0 = 0;
        var logNorm = 0;
        var logDensity = 0;
        var i;
        for (i = 0; i < v.alphas.length; i++) {
          alpha0 += v.alphas[i];
          logNorm -= logGamma(v.alphas[i]);
          if (v.point[i] > 0) logDensity += (v.alphas[i] - 1) * Math.log(v.point[i]);
          else if (v.alphas[i] < 1) logDensity = Infinity;
          else if (v.alphas[i] > 1) logDensity = -Infinity;
        }
        logNorm += logGamma(alpha0);
        var density = logDensity === -Infinity ? 0 : Math.exp(logNorm + logDensity);
        var means = [];
        var variances = [];
        for (i = 0; i < v.alphas.length; i++) {
          means.push(v.alphas[i] / alpha0);
          variances.push(v.alphas[i] * (alpha0 - v.alphas[i]) / (alpha0 * alpha0 * (alpha0 + 1)));
        }
        return {
          rows: [
            { label: "Density f(x\u2081, \u2026)", value: density }
          ],
          mean: means,
          variance: variances,
          meanLabel: "Means by component",
          varianceLabel: "Variances by component",
          note: "One component on its own, X\u1d62, follows the beta distribution with parameters \u03b1\u1d62 and \u03b1\u2080 \u2212 \u03b1\u1d62."
        };
      }
    },

    genericDiscrete: {
      label: "Discrete distribution",
      fields: [
        { name: "values", label: "Values, separated by commas", type: "vector", def: "0, 1, 2" },
        { name: "probabilities", label: "Probabilities, separated by commas", type: "vector", def: "0.25, 0.5, 0.25" }
      ],
      x: { label: "Value x", type: "number", def: 1 },
      validate: function (v) {
        if (v.values.length !== v.probabilities.length) return "Values and probabilities must have the same length.";
        var sum = 0;
        for (var i = 0; i < v.probabilities.length; i++) {
          if (v.probabilities[i] < 0 || v.probabilities[i] > 1) return "Each probability must be between 0 and 1.";
          sum += v.probabilities[i];
        }
        if (Math.abs(sum - 1) > 1e-6) return "Probabilities must sum to 1.";
        return null;
      },
      calculate: function (v) {
        var pmf = 0;
        var cdf = 0;
        var mean = 0;
        var second = 0;
        for (var i = 0; i < v.values.length; i++) {
          if (v.values[i] === v.x) pmf += v.probabilities[i];
          if (v.values[i] <= v.x) cdf += v.probabilities[i];
          mean += v.values[i] * v.probabilities[i];
          second += v.values[i] * v.values[i] * v.probabilities[i];
        }
        return discreteResult(pmf, cdf, mean, second - mean * mean);
      }
    },

    joint: {
      label: "Joint distribution (binary X and Y)",
      fields: [
        { name: "p00", label: "P(X = 0, Y = 0)", type: "probability", def: 0.43 },
        { name: "p01", label: "P(X = 0, Y = 1)", type: "probability", def: 0.09 },
        { name: "p10", label: "P(X = 1, Y = 0)", type: "probability", def: 0.44 },
        { name: "p11", label: "P(X = 1, Y = 1)", type: "probability", def: 0.04 },
        { name: "x", label: "Value x (0 or 1)", type: "integer", min: 0, max: 1, def: 0 },
        { name: "y", label: "Value y (0 or 1)", type: "integer", min: 0, max: 1, def: 0 }
      ],
      x: null,
      validate: jointValidate,
      calculate: function (v) {
        var cells = [[v.p00, v.p01], [v.p10, v.p11]];
        var cdf = 0;
        var i, j;
        for (i = 0; i <= v.x; i++) for (j = 0; j <= v.y; j++) cdf += cells[i][j];
        var px = [v.p00 + v.p01, v.p10 + v.p11];
        var py = [v.p00 + v.p10, v.p01 + v.p11];
        return {
          rows: [
            { label: "P(X = x, Y = y)", value: cells[v.x][v.y] },
            { label: "P(X \u2264 x, Y \u2264 y)", value: cdf },
            { label: "P(X = x)", value: px[v.x] },
            { label: "P(Y = y)", value: py[v.y] }
          ],
          mean: [px[1], py[1]],
          variance: [px[1] * (1 - px[1]), py[1] * (1 - py[1])],
          meanLabel: "Means [X, Y]",
          varianceLabel: "Variances [X, Y]"
        };
      }
    },

    conditional: {
      label: "Conditional distribution (binary X and Y)",
      fields: [
        { name: "p00", label: "P(X = 0, Y = 0)", type: "probability", def: 0.43 },
        { name: "p01", label: "P(X = 0, Y = 1)", type: "probability", def: 0.09 },
        { name: "p10", label: "P(X = 1, Y = 0)", type: "probability", def: 0.44 },
        { name: "p11", label: "P(X = 1, Y = 1)", type: "probability", def: 0.04 },
        { name: "x", label: "Value x (0 or 1)", type: "integer", min: 0, max: 1, def: 0 },
        { name: "y", label: "Condition Y = y (0 or 1)", type: "integer", min: 0, max: 1, def: 0 }
      ],
      x: null,
      validate: jointValidate,
      calculate: function (v) {
        var cells = [[v.p00, v.p01], [v.p10, v.p11]];
        var py = [v.p00 + v.p10, v.p01 + v.p11][v.y];
        if (py === 0) throw new Error("The condition has probability 0.");
        var p0 = cells[0][v.y] / py;
        var p1 = cells[1][v.y] / py;
        var pmf = v.x === 0 ? p0 : p1;
        var cdf = v.x === 0 ? p0 : 1;
        var mean = p1;
        return {
          rows: [
            { label: "P(X = x | Y = y)", value: pmf },
            { label: "P(X \u2264 x | Y = y)", value: cdf },
            { label: "P(X > x | Y = y)", value: 1 - cdf },
            { label: "P(Y = y)", value: py }
          ],
          mean: mean,
          variance: mean * (1 - mean),
          meanLabel: "Mean of X | Y = y",
          varianceLabel: "Variance of X | Y = y"
        };
      }
    },

    marginal: {
      label: "Marginal distribution (binary X and Y)",
      fields: [
        { name: "p00", label: "P(X = 0, Y = 0)", type: "probability", def: 0.43 },
        { name: "p01", label: "P(X = 0, Y = 1)", type: "probability", def: 0.09 },
        { name: "p10", label: "P(X = 1, Y = 0)", type: "probability", def: 0.44 },
        { name: "p11", label: "P(X = 1, Y = 1)", type: "probability", def: 0.04 },
        { name: "variable", label: "Variable (0 for X, 1 for Y)", type: "integer", min: 0, max: 1, def: 0 },
        { name: "value", label: "Value (0 or 1)", type: "integer", min: 0, max: 1, def: 0 }
      ],
      x: null,
      validate: jointValidate,
      calculate: function (v) {
        var px = [v.p00 + v.p01, v.p10 + v.p11];
        var py = [v.p00 + v.p10, v.p01 + v.p11];
        var dist = v.variable === 0 ? px : py;
        var pmf = dist[v.value];
        var cdf = v.value === 0 ? dist[0] : 1;
        var mean = dist[1];
        return {
          rows: [
            { label: v.variable === 0 ? "P(X = value)" : "P(Y = value)", value: pmf },
            { label: v.variable === 0 ? "P(X \u2264 value)" : "P(Y \u2264 value)", value: cdf },
            { label: "Upper tail", value: 1 - cdf }
          ],
          mean: mean,
          variance: mean * (1 - mean),
          meanLabel: v.variable === 0 ? "Mean of X" : "Mean of Y",
          varianceLabel: v.variable === 0 ? "Variance of X" : "Variance of Y"
        };
      }
    },

    sampleMean: {
      label: "Sampling distribution of a sample mean",
      fields: [
        { name: "mean", label: "Population mean \u03bc", type: "number", def: 0.5 },
        { name: "sd", label: "Population standard deviation \u03c3", type: "positive", def: 0.5 },
        { name: "n", label: "Sample size n", type: "count", def: 10 },
        { name: "x", label: "Sample mean x\u0304", type: "number", def: 0.6 }
      ],
      x: null,
      calculate: function (v) {
        var se = v.sd / Math.sqrt(v.n);
        var z = (v.x - v.mean) / se;
        var pdf = Math.exp(-0.5 * z * z) / (se * Math.sqrt(2 * Math.PI));
        var result = continuousResult(pdf, normalCdf(v.x, v.mean, se), v.mean, se * se);
        result.note = "Standard error: " + formatNumber(se) + ".";
        return result;
      }
    }
  };

  function jointValidate(v) {
    var sum = v.p00 + v.p01 + v.p10 + v.p11;
    return Math.abs(sum - 1) > 1e-6 ? "The four joint probabilities must sum to 1." : null;
  }

  function isInteger(x) {
    return Math.floor(x) === x;
  }

  function parseVector(text) {
    return String(text).split(",").map(function (part) {
      return Number(part.trim());
    });
  }

  function readField(field, raw) {
    if (field.type === "vector") {
      var values = parseVector(raw);
      if (values.some(function (x) { return !isFinite(x); })) throw new Error(field.label + " must be a comma-separated list of numbers.");
      return values;
    }
    var value = Number(raw);
    if (!isFinite(value)) throw new Error(field.label + " must be a number.");
    if (field.type === "probability" && (value < 0 || value > 1)) throw new Error(field.label + " must be between 0 and 1.");
    if (field.type === "probabilityExclusive" && (value <= 0 || value > 1)) throw new Error(field.label + " must be greater than 0 and at most 1.");
    if (field.type === "positive" && value <= 0) throw new Error(field.label + " must be greater than 0.");
    if (field.type === "count" && (!isInteger(value) || value < 1)) throw new Error(field.label + " must be a positive integer.");
    if (field.type === "integer") {
      if (!isInteger(value)) throw new Error(field.label + " must be an integer.");
      if (field.min !== undefined && value < field.min) throw new Error(field.label + " must be at least " + field.min + ".");
      if (field.max !== undefined && value > field.max) throw new Error(field.label + " must be at most " + field.max + ".");
    }
    return value;
  }

  function calculate(type, values) {
    var schema = calculators[type];
    if (!schema) throw new Error("Unknown distribution: " + type);
    if (schema.validate) {
      var error = schema.validate(values);
      if (error) throw new Error(error);
    }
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
    wrapper.className = "dist-calc-field";
    var span = document.createElement("span");
    span.textContent = field.label;
    var input = document.createElement("input");
    input.name = field.name;
    input.value = value !== undefined ? value : field.def;
    input.inputMode = "decimal";
    if (field.type === "integer" || field.type === "count") input.step = "1";
    else if (field.type !== "vector") input.step = "any";
    wrapper.appendChild(span);
    wrapper.appendChild(input);
    return wrapper;
  }

  function renderResult(container, result) {
    container.innerHTML = "";
    var list = document.createElement("dl");
    list.className = "dist-calc-results";
    result.rows.forEach(function (row) {
      var dt = document.createElement("dt");
      dt.textContent = row.label;
      var dd = document.createElement("dd");
      dd.textContent = formatNumber(row.value);
      list.appendChild(dt);
      list.appendChild(dd);
    });
    var meanDt = document.createElement("dt");
    meanDt.textContent = result.meanLabel || "Mean";
    var meanDd = document.createElement("dd");
    meanDd.textContent = formatNumber(result.mean);
    var varDt = document.createElement("dt");
    varDt.textContent = result.varianceLabel || "Variance";
    var varDd = document.createElement("dd");
    varDd.textContent = formatNumber(result.variance);
    list.appendChild(meanDt);
    list.appendChild(meanDd);
    list.appendChild(varDt);
    list.appendChild(varDd);
    container.appendChild(list);
    if (result.note) {
      var note = document.createElement("p");
      note.className = "dist-calc-note";
      note.textContent = result.note;
      container.appendChild(note);
    }
  }

  function initCalculator(root) {
    var config = JSON.parse(root.getAttribute("data-config") || "{}");
    var fieldsHost = root.querySelector(".dist-calc-fields");
    var output = root.querySelector(".dist-calc-output");
    var errorHost = root.querySelector(".dist-calc-error");
    var form = root.querySelector("form");
    var currentType = config.type;
    var typeSelect = root.querySelector(".dist-calc-type");

    function buildFields() {
      fieldsHost.innerHTML = "";
      var schema = calculators[currentType];
      if (!schema) return;
      var defaults = config.defaults || {};
      schema.fields.forEach(function (field) {
        fieldsHost.appendChild(fieldInput(field, defaults[field.name]));
      });
      if (schema.x) fieldsHost.appendChild(fieldInput(Object.assign({ name: "x" }, schema.x), defaults.x));
    }

    function collect() {
      var schema = calculators[currentType];
      var values = {};
      var inputs = fieldsHost.querySelectorAll("input");
      var byName = {};
      inputs.forEach(function (input) { byName[input.name] = input.value; });
      schema.fields.forEach(function (field) { values[field.name] = readField(field, byName[field.name]); });
      if (schema.x) values.x = readField(Object.assign({ name: "x" }, schema.x), byName.x);
      return values;
    }

    if (typeSelect) {
      if (config.defaultType && calculators[config.defaultType]) {
        typeSelect.value = config.defaultType;
      }
      currentType = typeSelect.value;
      typeSelect.addEventListener("change", function () {
        currentType = typeSelect.value;
        config.defaults = {};
        buildFields();
        output.innerHTML = "";
        errorHost.textContent = "";
      });
    }
    buildFields();

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      errorHost.textContent = "";
      try {
        renderResult(output, calculate(currentType, collect()));
      } catch (error) {
        output.innerHTML = "";
        errorHost.textContent = error.message;
      }
    });
  }

  var core = {
    calculators: calculators,
    calculate: calculate,
    logGamma: logGamma,
    logBeta: logBeta,
    zeta: zeta,
    regularizedBeta: regularizedBeta,
    regularizedGammaP: regularizedGammaP,
    normalCdf: normalCdf,
    formatNumber: formatNumber
  };

  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiDistributionCalculators = core;

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll("[data-distribution-calculator]").forEach(initCalculator);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
