/* MLWiki combinatorics calculator. Dependency-free. Core exported for Node. Counts are exact (BigInt). */
(function (global) {
  "use strict";
  function fact(n) { var r = 1n; for (var i = 2n; i <= BigInt(n); i++) r *= i; return r; }
  function chooseBI(n, r) {
    if (r < 0 || r > n) return 0n;
    r = Math.min(r, n - r); var res = 1n;
    for (var i = 0; i < r; i++) res = res * BigInt(n - i) / BigInt(i + 1);
    return res;
  }
  function count(n, r, order, replacement) {
    n = Number(n); r = Number(r);
    if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0) throw new Error("n and r must be nonnegative integers.");
    var value, formula, defined = true;
    if (replacement && order) { value = BigInt(n) ** BigInt(r); formula = n + "^" + r + " = " + value.toString(); }
    else if (replacement && !order) { if (n === 0) { value = r === 0 ? 1n : 0n; } else value = chooseBI(n + r - 1, r); formula = "C(" + n + " + " + r + " - 1, " + r + ") = C(" + (n + r - 1) + ", " + r + ") = " + (value !== null ? value.toString() : ""); if (n === 0 && r > 0) defined = false; }
    else if (!replacement && order) { if (r > n) { value = 0n; defined = false; } else value = fact(n) / fact(n - r); formula = n + "! / (" + n + " - " + r + ")! = " + (defined ? value.toString() : "0 (r > n: not defined, count 0)"); }
    else { if (r > n) { value = 0n; defined = false; } else value = chooseBI(n, r); formula = "C(" + n + ", " + r + ") = " + n + "! / (" + r + "! (" + n + " - " + r + ")!) = " + (defined ? value.toString() : "0"); }
    if (!defined && !( !replacement )) { /* keep */ }
    return { n: n, r: r, order: !!order, replacement: !!replacement, count: value.toString(), defined: defined, formula: formula };
  }
  var core = { count: count, fact: function (n) { return fact(n).toString(); }, choose: function (n, r) { return chooseBI(n, r).toString(); } };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiCombinatoricsCalculator = core;
  if (typeof document === "undefined") return;
  function init(root) {
    var out = root.querySelector(".comb-out"), err = root.querySelector(".comb-err");
    function run(ev) {
      if (ev) ev.preventDefault(); err.textContent = "";
      try {
        var n = parseInt(root.querySelector(".comb-n").value, 10), r = parseInt(root.querySelector(".comb-r").value, 10);
        var res = count(n, r, root.querySelector(".comb-order").checked, root.querySelector(".comb-repl").checked);
        out.textContent = "Count: " + res.count + (res.defined ? "" : " (r > n without replacement: not defined, count 0)") + ". Formula: " + res.formula + ".";
      } catch (e) { out.textContent = ""; err.textContent = e.message; }
    }
    root.querySelector(".comb-form").addEventListener("submit", run);
    root.querySelectorAll("input").forEach(function (el) { el.addEventListener("change", run); }); run();
  }
  document.addEventListener("DOMContentLoaded", function () { document.querySelectorAll("[data-combinatorics-calculator]").forEach(init); });
})(typeof window !== "undefined" ? window : globalThis);
