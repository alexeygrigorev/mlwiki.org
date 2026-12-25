/* MLWiki Apriori explorer.
 * Dependency-free. Core exported for Node so the counts can be
 * checked against a brute-force reference.
 */
(function (global) {
  "use strict";

  var DEFAULT_TRANSACTIONS = [
    ["bread", "milk"],
    ["bread", "diapers", "beer", "eggs"],
    ["milk", "diapers", "beer", "cola"],
    ["bread", "milk", "diapers", "beer"],
    ["bread", "milk", "diapers", "cola"],
    ["bread", "milk", "eggs"],
    ["milk", "diapers", "cola"],
    ["bread", "beer", "eggs"]
  ];

  function parseTransactions(text) {
    return text.split("\n").map(function (line) {
      var items = line.split(",").map(function (s) { return s.trim(); })
        .filter(function (s) { return s.length > 0; });
      return Array.from(new Set(items)).sort();
    }).filter(function (t) { return t.length > 0; });
  }

  function key(itemset) { return itemset.join("\u0001"); }

  function countItemset(transactions, itemset) {
    var c = 0;
    transactions.forEach(function (t) {
      var set = new Set(t);
      if (itemset.every(function (i) { return set.has(i); })) c++;
    });
    return c;
  }

  /* level-wise Apriori: returns [{items, count}] sorted by size, then count desc */
  function frequentItemsets(transactions, minCount) {
    var items = new Set();
    transactions.forEach(function (t) { t.forEach(function (i) { items.add(i); }); });
    var current = Array.from(items).sort().map(function (i) { return [i]; })
      .map(function (s) { return { items: s, count: countItemset(transactions, s) }; })
      .filter(function (e) { return e.count >= minCount; });
    var all = current.slice();
    var k = 2;
    while (current.length > 0 && k <= 6) {
      var prevKeys = new Set(current.map(function (e) { return key(e.items); }));
      var candidates = new Set();
      var prev = current.map(function (e) { return e.items; });
      var i, j;
      for (i = 0; i < prev.length; i++) {
        for (j = i + 1; j < prev.length; j++) {
          var union = Array.from(new Set(prev[i].concat(prev[j]))).sort();
          if (union.length !== k) continue;
          /* prune: every (k-1)-subset must be frequent */
          var ok = true;
          for (var m = 0; m < union.length; m++) {
            var sub = union.filter(function (_, idx) { return idx !== m; });
            if (!prevKeys.has(key(sub))) { ok = false; break; }
          }
          if (ok) candidates.add(key(union));
        }
      }
      var next = Array.from(candidates).map(function (kk) {
        var s = kk.split("\u0001");
        return { items: s, count: countItemset(transactions, s) };
      }).filter(function (e) { return e.count >= minCount; });
      all = all.concat(next);
      current = next;
      k++;
    }
    all.sort(function (a, b) {
      return (a.items.length - b.items.length) || (b.count - a.count) ||
        (key(a.items) < key(b.items) ? -1 : 1);
    });
    return all;
  }

  /* rules A -> B from frequent itemsets, with support/confidence/lift */
  function associationRules(transactions, minCount, minConfidence) {
    var n = transactions.length;
    var freq = frequentItemsets(transactions, minCount);
    var counts = {};
    freq.forEach(function (e) { counts[key(e.items)] = e.count; });
    var rules = [];
    freq.forEach(function (e) {
      if (e.items.length < 2) return;
      var items = e.items;
      var total = Math.pow(2, items.length) - 2;
      for (var mask = 1; mask <= total; mask++) {
        var A = [], B = [];
        items.forEach(function (it, idx) { (mask & (1 << idx) ? A : B).push(it); });
        if (!A.length || !B.length) continue;
        var cA = counts[key(A)], cB = counts[key(B)];
        if (cA === undefined || cB === undefined) continue;
        var conf = e.count / cA;
        if (conf < minConfidence) continue;
        rules.push({
          from: A, to: B,
          support: e.count / n,
          confidence: conf,
          lift: conf / (cB / n)
        });
      }
    });
    rules.sort(function (a, b) {
      return (b.lift - a.lift) || (b.confidence - a.confidence) ||
        (key(a.from) < key(b.from) ? -1 : 1);
    });
    return rules;
  }

  var Core = {
    DEFAULT_TRANSACTIONS: DEFAULT_TRANSACTIONS,
    parseTransactions: parseTransactions,
    countItemset: countItemset,
    frequentItemsets: frequentItemsets,
    associationRules: associationRules
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Core;
  global.AprioriExplorer = Core;

  if (typeof document === "undefined") return;

  function fmt(x, d) { return Number(x).toFixed(d === undefined ? 3 : d); }

  function initSection(section) {
    var area = section.querySelector(".ap-transactions");
    var supInput = section.querySelector(".ap-minsup");
    var confInput = section.querySelector(".ap-minconf");
    var supVal = section.querySelector(".ap-minsup-val");
    var confVal = section.querySelector(".ap-minconf-val");
    var output = section.querySelector(".ap-output");
    if (!area || !output) return;
    area.value = Core.DEFAULT_TRANSACTIONS.map(function (t) { return t.join(", "); }).join("\n");
    function draw() {
      var transactions = Core.parseTransactions(area.value);
      var minSup = Number(supInput.value);
      var minConf = Number(confInput.value);
      supVal.textContent = minSup;
      confVal.textContent = fmt(minConf, 2);
      if (!transactions.length) { output.innerHTML = "No transactions."; return; }
      var freq = Core.frequentItemsets(transactions, minSup);
      var rules = Core.associationRules(transactions, minSup, minConf);
      var html = "<p>" + transactions.length + " transactions. Frequent itemsets (count &ge; " + minSup + "):</p><ul>";
      freq.forEach(function (e) {
        html += "<li>{" + e.items.join(", ") + "} — " + e.count +
          " (" + fmt(100 * e.count / transactions.length, 1) + "%)</li>";
      });
      html += "</ul>";
      if (rules.length) {
        html += "<p>Rules (confidence &ge; " + fmt(minConf, 2) + "), by lift:</p><ul>";
        rules.slice(0, 15).forEach(function (r) {
          html += "<li>{" + r.from.join(", ") + "} -&gt; {" + r.to.join(", ") + "}" +
            " — support " + fmt(r.support, 3) + ", confidence " + fmt(r.confidence, 3) +
            ", lift " + fmt(r.lift, 3) + "</li>";
        });
        html += "</ul>";
      } else {
        html += "<p>No rules at this confidence.</p>";
      }
      output.innerHTML = html;
    }
    [area, supInput, confInput].forEach(function (el) {
      el.addEventListener("input", draw);
    });
    draw();
  }

  function boot() {
    var sections = document.querySelectorAll("[data-apriori-explorer]");
    for (var i = 0; i < sections.length; i++) initSection(sections[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(typeof window !== "undefined" ? window : globalThis);
