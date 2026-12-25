/* MLWiki TF-IDF and language-model smoothing explorers.
 * Dependency-free. The core is exported when this file is loaded in Node
 * so the published calculations can be checked against reference values.
 *
 * TF-IDF mode:
 *   tokenize: lowercase, split on non-letters.
 *   tf(w, d) = count(w, d) / |d|
 *   idf(w)   = ln((1 + N) / (1 + df(w))) + 1
 *   weight   = tf * idf; ranking by cosine similarity to the query vector.
 *
 * Smoothing mode (add-alpha / Laplace smoothing):
 *   P(w) = (c(w) + alpha) / (N + alpha * (V + 1))
 *   where V is the number of vocabulary words and the +1 is the <unk>
 *   event, which collects the total probability mass on unseen events.
 */
(function (global) {
  "use strict";

  function tokenize(text) {
    return String(text == null ? "" : text)
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter(function (token) { return token.length > 0; });
  }

  function countTokens(tokens) {
    var counts = {};
    tokens.forEach(function (token) {
      counts[token] = (counts[token] || 0) + 1;
    });
    return counts;
  }

  function idf(numDocs, df) {
    return Math.log((1 + numDocs) / (1 + df)) + 1;
  }

  function computeTfidf(documents, query) {
    var docs = documents.map(function (text) {
      var tokens = tokenize(text);
      return { text: text, tokens: tokens, length: tokens.length, counts: countTokens(tokens) };
    });
    var queryTokens = tokenize(query);
    var queryCounts = countTokens(queryTokens);

    var queryTerms = Object.keys(queryCounts).sort();

    var numDocs = docs.length;
    var df = {};
    queryTerms.forEach(function (term) {
      var n = 0;
      docs.forEach(function (doc) { if (doc.counts[term]) n += 1; });
      df[term] = n;
    });

    var terms = queryTerms.map(function (term) {
      var termIdf = idf(numDocs, df[term]);
      var queryTf = queryTokens.length ? queryCounts[term] / queryTokens.length : 0;
      return {
        term: term,
        df: df[term],
        idf: termIdf,
        query: { count: queryCounts[term], tf: queryTf, tfidf: queryTf * termIdf },
        documents: docs.map(function (doc) {
          var count = doc.counts[term] || 0;
          var tf = doc.length ? count / doc.length : 0;
          return { count: count, tf: tf, tfidf: tf * termIdf };
        })
      };
    });

    var queryVector = terms.map(function (t) { return t.query.tfidf; });
    var queryNorm = Math.sqrt(queryVector.reduce(function (s, x) { return s + x * x; }, 0));

    var docResults = docs.map(function (doc, i) {
      var vector = terms.map(function (t) { return t.documents[i].tfidf; });
      var norm = Math.sqrt(vector.reduce(function (s, x) { return s + x * x; }, 0));
      var dot = vector.reduce(function (s, x, j) { return s + x * queryVector[j]; }, 0);
      var cosine = norm > 0 && queryNorm > 0 ? dot / (norm * queryNorm) : 0;
      return {
        index: i,
        text: doc.text,
        tokens: doc.tokens,
        length: doc.length,
        vector: vector,
        norm: norm,
        cosine: cosine
      };
    });

    var ranking = docResults.slice().sort(function (a, b) {
      if (b.cosine !== a.cosine) return b.cosine - a.cosine;
      return a.index - b.index;
    });

    return {
      numDocs: numDocs,
      queryTerms: queryTerms,
      queryTokens: queryTokens,
      terms: terms,
      queryVector: queryVector,
      queryNorm: queryNorm,
      documents: docResults,
      ranking: ranking
    };
  }

  function smoothCounts(entries, alpha) {
    // entries: array of [word, count] pairs (order preserved).
    var total = 0;
    entries.forEach(function (entry) { total += entry[1]; });
    var vocabSize = entries.length + 1; // + 1 for <unk>
    var denominator = total + alpha * vocabSize;
    var rows = entries.map(function (entry) {
      return {
        word: entry[0],
        count: entry[1],
        probability: denominator > 0 ? (entry[1] + alpha) / denominator : 0
      };
    });
    var unkProbability = denominator > 0 ? alpha / denominator : 0;
    var sum = rows.reduce(function (s, r) { return s + r.probability; }, unkProbability);
    return {
      total: total,
      vocabSize: vocabSize,
      alpha: alpha,
      denominator: denominator,
      rows: rows,
      unk: { word: "<unk>", count: 0, probability: unkProbability },
      unseenMass: unkProbability,
      sum: sum
    };
  }

  function formatNumber(x) {
    if (x === 0) return "0";
    var abs = Math.abs(x);
    if (abs >= 0.0001 && abs < 10000) return String(Math.round(x * 1e6) / 1e6);
    return x.toExponential(4);
  }

  /* ---------------- DOM ---------------- */

  var DEFAULT_DOCS = [
    "the cat sits on the mat",
    "the dog sits on the rug",
    "machine learning learns from data",
    "the cat and the dog are friends",
    ""
  ];
  var DEFAULT_QUERY = "cat";
  var DEFAULT_COUNTS = [
    ["the", 10],
    ["cat", 4],
    ["dog", 3],
    ["sits", 2],
    ["mat", 1]
  ];

  function el(tag, text) {
    var node = document.createElement(tag);
    if (text != null) node.textContent = text;
    return node;
  }

  function initTfidf(section, config) {
    var docsHost = section.querySelector(".tidx-docs");
    var queryInput = section.querySelector(".tidx-query");
    var output = section.querySelector(".tidx-output");
    var errorHost = section.querySelector(".tidx-error");
    var defaults = (config.defaults && config.defaults.documents) || DEFAULT_DOCS;
    var docInputs = [];
    for (var i = 0; i < 5; i++) {
      var label = el("label");
      label.className = "tidx-field";
      label.appendChild(el("span", "Document " + (i + 1)));
      var input = document.createElement("input");
      input.type = "text";
      input.value = defaults[i] || "";
      input.className = "tidx-doc";
      label.appendChild(input);
      docsHost.appendChild(label);
      docInputs.push(input);
    }
    queryInput.value = (config.defaults && config.defaults.query) || DEFAULT_QUERY;

    function render() {
      errorHost.textContent = "";
      var documents = docInputs.map(function (input) { return input.value; })
        .filter(function (text) { return tokenize(text).length > 0; });
      if (documents.length === 0) {
        output.innerHTML = "";
        errorHost.textContent = "Enter at least one non-empty document.";
        return;
      }
      if (tokenize(queryInput.value).length === 0) {
        output.innerHTML = "";
        errorHost.textContent = "Enter a query with at least one word.";
        return;
      }
      var result = computeTfidf(documents, queryInput.value);

      output.innerHTML = "";
      var table = el("table");
      table.className = "tidx-table";
      var head = el("tr");
      ["term", "df", "idf"].forEach(function (h) { head.appendChild(el("th", h)); });
      result.documents.forEach(function (doc, i) {
        head.appendChild(el("th", "tf-idf in d" + (i + 1)));
      });
      head.appendChild(el("th", "tf-idf in query"));
      table.appendChild(head);
      result.terms.forEach(function (t) {
        var row = el("tr");
        row.appendChild(el("td", t.term));
        row.appendChild(el("td", String(t.df)));
        row.appendChild(el("td", formatNumber(t.idf)));
        t.documents.forEach(function (d) { row.appendChild(el("td", formatNumber(d.tfidf))); });
        row.appendChild(el("td", formatNumber(t.query.tfidf)));
        table.appendChild(row);
      });
      output.appendChild(table);

      var heading = el("h3", "Ranking by cosine similarity to the query");
      output.appendChild(heading);
      var list = el("ol");
      list.className = "tidx-ranking";
      result.ranking.forEach(function (doc) {
        var item = el("li", "d" + (doc.index + 1) + " — cosine " + formatNumber(doc.cosine) + " — " + doc.text);
        list.appendChild(item);
      });
      output.appendChild(list);
    }

    section.querySelector(".tidx-form").addEventListener("submit", function (event) {
      event.preventDefault();
      render();
    });
    docInputs.concat([queryInput]).forEach(function (input) {
      input.addEventListener("input", render);
    });
    render();
  }

  function parseCounts(text) {
    var entries = [];
    String(text).split("\n").forEach(function (line) {
      var m = line.match(/^\s*([^:]+?)\s*:\s*(\d+(?:\.\d+)?)\s*$/);
      if (m) entries.push([m[1], Number(m[2])]);
    });
    return entries;
  }

  function initSmoothing(section, config) {
    var countsInput = section.querySelector(".tidx-counts");
    var alphaInput = section.querySelector(".tidx-alpha");
    var alphaValue = section.querySelector(".tidx-alpha-value");
    var output = section.querySelector(".tidx-output");
    var errorHost = section.querySelector(".tidx-error");
    var defaults = (config.defaults && config.defaults.counts) || DEFAULT_COUNTS;
    countsInput.value = defaults.map(function (e) { return e[0] + ": " + e[1]; }).join("\n");
    if (config.defaults && typeof config.defaults.alpha === "number") {
      alphaInput.value = config.defaults.alpha;
    }

    function render() {
      errorHost.textContent = "";
      var entries = parseCounts(countsInput.value);
      if (entries.length === 0) {
        output.innerHTML = "";
        errorHost.textContent = "Enter at least one line of the form word: count.";
        return;
      }
      var alpha = Number(alphaInput.value);
      alphaValue.textContent = formatNumber(alpha);
      var result = smoothCounts(entries, alpha);

      output.innerHTML = "";
      var table = el("table");
      table.className = "tidx-table";
      var head = el("tr");
      ["word", "count", "P(word)"].forEach(function (h) { head.appendChild(el("th", h)); });
      table.appendChild(head);
      result.rows.concat([result.unk]).forEach(function (r) {
        var row = el("tr");
        row.appendChild(el("td", r.word));
        row.appendChild(el("td", String(r.count)));
        row.appendChild(el("td", formatNumber(r.probability)));
        table.appendChild(row);
      });
      output.appendChild(table);
      output.appendChild(el("p",
        "Total count N = " + result.total + ", vocabulary size with <unk> = " + result.vocabSize +
        ". Probability mass on unseen events (the <unk> row): " + formatNumber(result.unseenMass) +
        ". The probabilities sum to " + formatNumber(result.sum) + "."));
    }

    section.querySelector(".tidx-form").addEventListener("submit", function (event) {
      event.preventDefault();
      render();
    });
    countsInput.addEventListener("input", render);
    alphaInput.addEventListener("input", render);
    render();
  }

  function initExplorer(section) {
    var config = {};
    try { config = JSON.parse(section.getAttribute("data-config") || "{}"); } catch (e) { config = {}; }
    if (config.mode === "smoothing") initSmoothing(section, config);
    else initTfidf(section, config);
  }

  var core = {
    tokenize: tokenize,
    idf: idf,
    computeTfidf: computeTfidf,
    smoothCounts: smoothCounts,
    parseCounts: parseCounts,
    formatNumber: formatNumber,
    DEFAULT_DOCS: DEFAULT_DOCS.filter(function (d) { return d.length > 0; }),
    DEFAULT_QUERY: DEFAULT_QUERY,
    DEFAULT_COUNTS: DEFAULT_COUNTS
  };

  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiTfidfExplorer = core;

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      document.querySelectorAll("[data-tfidf-explorer]").forEach(initExplorer);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
