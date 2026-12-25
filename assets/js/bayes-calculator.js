/* MLWiki Bayes calculator. Dependency-free. Core exported for Node. */
(function (global) {
  "use strict";
  // P(D|+) = sens*prior / (sens*prior + fpr*(1-prior))
  function posterior(prior, sensitivity, falsePositiveRate) {
    var args = [prior, sensitivity, falsePositiveRate];
    for (var i = 0; i < args.length; i++) if (!(args[i] >= 0 && args[i] <= 1)) throw new Error("Prior, sensitivity and false-positive rate must be between 0 and 1.");
    var jointTrue = sensitivity * prior;
    var jointFalse = falsePositiveRate * (1 - prior);
    var pPositive = jointTrue + jointFalse;
    var post = pPositive === 0 ? 0 : jointTrue / pPositive;
    var jointMiss = (1 - sensitivity) * prior;
    var jointTrueNeg = (1 - falsePositiveRate) * (1 - prior);
    var pNegative = jointMiss + jointTrueNeg;
    var postNeg = pNegative === 0 ? 0 : jointMiss / pNegative;
    return { prior: prior, sensitivity: sensitivity, falsePositiveRate: falsePositiveRate, jointTrue: jointTrue, jointFalse: jointFalse, pPositive: pPositive, posterior: post, posteriorNegative: postNeg };
  }
  var core = { posterior: posterior };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiBayesCalculator = core;
  if (typeof document === "undefined") return;
  function fmt(x) { return Number(x).toPrecision(6).replace(/\.?0+$/, ""); }
  function init(root) {
    var out = root.querySelector(".bayes-out"), err = root.querySelector(".bayes-err");
    function run(ev) {
      if (ev) ev.preventDefault(); err.textContent = "";
      try {
        var r = posterior(parseFloat(root.querySelector(".bayes-prior").value), parseFloat(root.querySelector(".bayes-sens").value), parseFloat(root.querySelector(".bayes-fpr").value));
        out.textContent = "P(test positive) = " + fmt(r.sensitivity) + " * " + fmt(r.prior) + " + " + fmt(r.falsePositiveRate) + " * (1 - " + fmt(r.prior) + ") = " + fmt(r.pPositive) + ". Posterior P(condition | positive) = " + fmt(r.jointTrue) + " / " + fmt(r.pPositive) + " = " + fmt(r.posterior) + ". After a negative test: P(condition | negative) = " + fmt(r.posteriorNegative) + ".";
      } catch (e) { out.textContent = ""; err.textContent = e.message; }
    }
    root.querySelector(".bayes-form").addEventListener("submit", run);
    root.querySelectorAll("input").forEach(function (el) { el.addEventListener("change", run); }); run();
  }
  document.addEventListener("DOMContentLoaded", function () { document.querySelectorAll("[data-bayes-calculator]").forEach(init); });
})(typeof window !== "undefined" ? window : globalThis);
