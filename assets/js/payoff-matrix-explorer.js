/* MLWiki 2x2 payoff matrix explorer.
 * Dependency-free. One reusable component: an editable 2x2 payoff matrix
 * that computes best responses, pure-strategy Nash equilibria, dominated
 * strategies and the fully mixed Nash equilibrium, live.
 * The core solver is exported when this file is loaded in Node so the
 * published analysis can be checked against known games.
 */
(function (global) {
  "use strict";

  var EPS = 1e-9;

  /* ---------------- core solver ----------------
   * A game is { u1: [[a, b], [c, d]], u2: [[e, f], [g, h]] } where
   * u1[i][j] is the row player's payoff and u2[i][j] the column player's
   * payoff when the row player picks strategy i and the column player
   * picks strategy j.
   */

  function fromCells(cells) {
    // cells in reading order: (0,0), (0,1), (1,0), (1,1); each [u1, u2].
    return {
      u1: [
        [cells[0][0], cells[1][0]],
        [cells[2][0], cells[3][0]]
      ],
      u2: [
        [cells[0][1], cells[1][1]],
        [cells[2][1], cells[3][1]]
      ]
    };
  }

  function bestResponsesTo(u, own) {
    // For one player: u is that player's payoff matrix indexed
    // [own strategy][opponent strategy] when own === "row", or
    // [opponent strategy][own strategy] when own === "col"; the result
    // is, per opponent strategy, the list of own best strategies.
    var result = [[], []];
    for (var o = 0; o < 2; o++) {
      var pay = function (s) {
        return own === "row" ? u[s][o] : u[o][s];
      };
      var best = Math.max(pay(0), pay(1));
      for (var s = 0; s < 2; s++) {
        if (Math.abs(pay(s) - best) <= EPS) result[o].push(s);
      }
    }
    return result;
  }

  function dominanceFor(u, own) {
    // Per own strategy: is it dominated, and by which strategy, and how.
    // strict: the other strategy pays strictly more against both
    // opponent strategies. weak: at least as much against both and
    // strictly more against at least one.
    var pay = function (s, o) {
      return own === "row" ? u[s][o] : u[o][s];
    };
    var dominated = [null, null];
    var dominates = [null, null];
    for (var s = 0; s < 2; s++) {
      var t = 1 - s;
      var gt = 0;
      var lt = 0;
      for (var o = 0; o < 2; o++) {
        if (pay(s, o) > pay(t, o) + EPS) gt++;
        if (pay(s, o) < pay(t, o) - EPS) lt++;
      }
      if (lt === 0 && gt === 2) {
        dominates[s] = { over: t, kind: "strict" };
        dominated[t] = { by: s, kind: "strict" };
      } else if (lt === 0 && gt === 1) {
        dominates[s] = { over: t, kind: "weak" };
        if (!dominated[t] || dominated[t].kind !== "strict") {
          dominated[t] = { by: s, kind: "weak" };
        }
      }
    }
    return { dominated: dominated, dominates: dominates };
  }

  function solveMix(uRow, uCol) {
    // p: probability that the ROW player plays strategy 0, chosen so the
    // column player is indifferent between their two strategies.
    // q: probability that the COLUMN player plays strategy 0, chosen so
    // the row player is indifferent.
    var denP = uCol[0][0] - uCol[1][0] - uCol[0][1] + uCol[1][1];
    var numP = uCol[1][1] - uCol[1][0];
    var denQ = uRow[0][0] - uRow[0][1] - uRow[1][0] + uRow[1][1];
    var numQ = uRow[1][1] - uRow[0][1];
    var mix = {
      p: null,
      q: null,
      pRaw: null,
      qRaw: null,
      colIndifferentEverywhere: false,
      rowIndifferentEverywhere: false
    };
    if (Math.abs(denP) <= EPS) {
      mix.colIndifferentEverywhere = Math.abs(numP) <= EPS;
    } else {
      mix.pRaw = numP / denP;
      if (mix.pRaw > EPS && mix.pRaw < 1 - EPS) mix.p = mix.pRaw;
    }
    if (Math.abs(denQ) <= EPS) {
      mix.rowIndifferentEverywhere = Math.abs(numQ) <= EPS;
    } else {
      mix.qRaw = numQ / denQ;
      if (mix.qRaw > EPS && mix.qRaw < 1 - EPS) mix.q = mix.qRaw;
    }
    if (mix.p !== null && mix.q !== null) {
      // Expected payoffs under the mixed profile (for the derivation).
      mix.rowPayoff = mix.q * uRow[0][0] + (1 - mix.q) * uRow[0][1];
      mix.colPayoff = mix.p * uCol[0][0] + (1 - mix.p) * uCol[1][0];
      mix.exists = true;
    } else {
      mix.exists = false;
    }
    return mix;
  }

  function analyze(game) {
    var brRow = bestResponsesTo(game.u1, "row"); // per column: best rows
    var brCol = bestResponsesTo(game.u2, "col"); // per row: best cols
    var pureNash = [];
    for (var i = 0; i < 2; i++) {
      for (var j = 0; j < 2; j++) {
        if (brRow[j].indexOf(i) >= 0 && brCol[i].indexOf(j) >= 0) {
          pureNash.push([i, j]);
        }
      }
    }
    return {
      brRow: brRow,
      brCol: brCol,
      pureNash: pureNash,
      rowDominance: dominanceFor(game.u1, "row"),
      colDominance: dominanceFor(game.u2, "col"),
      mixed: solveMix(game.u1, game.u2)
    };
  }

  /* ---------------- formatting ---------------- */

  function fmtNum(x) {
    if (!isFinite(x)) return String(x);
    var r = Math.round(x * 10000) / 10000;
    if (Object.is(r, -0)) r = 0;
    return String(r);
  }

  function fmtProb(x) {
    for (var b = 2; b <= 16; b++) {
      var a = Math.round(x * b);
      if (a > 0 && a < b && Math.abs(x - a / b) <= 1e-9) {
        return a + "/" + b + " \u2248 " + fmtNum(x);
      }
    }
    return fmtNum(x);
  }

  /* ---------------- canonical presets ---------------- */

  var PRESETS = {
    "prisoners-dilemma": {
      title: "Prisoner's Dilemma",
      rowPlayer: "Prisoner 1",
      colPlayer: "Prisoner 2",
      rowStrategies: ["Cooperate", "Defect"],
      colStrategies: ["Cooperate", "Defect"],
      cells: [[3, 3], [0, 5], [5, 0], [1, 1]]
    },
    "matching-pennies": {
      title: "Matching Pennies",
      rowPlayer: "Player 1",
      colPlayer: "Player 2",
      rowStrategies: ["Head", "Tail"],
      colStrategies: ["Head", "Tail"],
      cells: [[1, -1], [-1, 1], [-1, 1], [1, -1]]
    },
    "battle-of-the-sexes": {
      title: "Battle of the Sexes",
      rowPlayer: "Husband",
      colPlayer: "Wife",
      rowStrategies: ["B", "F"],
      colStrategies: ["B", "F"],
      cells: [[2, 1], [0, 0], [0, 0], [1, 2]]
    },
    "chicken": {
      title: "Chicken (Hawk\u2013Dove)",
      rowPlayer: "Player 1",
      colPlayer: "Player 2",
      rowStrategies: ["Swerve", "Straight"],
      colStrategies: ["Swerve", "Straight"],
      cells: [[0, 0], [-1, 1], [1, -1], [-10, -10]]
    },
    "stag-hunt": {
      title: "Stag Hunt",
      rowPlayer: "Hunter 1",
      colPlayer: "Hunter 2",
      rowStrategies: ["Stag", "Hare"],
      colStrategies: ["Stag", "Hare"],
      cells: [[4, 4], [0, 3], [3, 0], [3, 3]]
    },
    "coordination": {
      title: "Coordination Game",
      rowPlayer: "Player 1",
      colPlayer: "Player 2",
      rowStrategies: ["Left", "Right"],
      colStrategies: ["Left", "Right"],
      cells: [[1, 1], [0, 0], [0, 0], [1, 1]]
    }
  };

  /* ---------------- browser UI ---------------- */

  var STYLE_ID = "payoff-explorer-style";
  var CSS = [
    ".payoff-explorer{border:1px solid var(--mw-panel-border,#e1e4e8);border-radius:var(--mw-radius,6px);padding:1.25rem 1.5rem;margin:1.25rem 0;background:var(--mw-panel-bg,#f6f8fa);overflow-x:auto}",
    ".payoff-explorer table{display:table;width:auto;max-width:100%;border-collapse:collapse;margin:8px 0;background:#fff;font-size:0.92rem}",
    ".payoff-explorer th,.payoff-explorer td{border:1px solid var(--mw-panel-border,#e1e4e8);padding:0.35rem 0.6rem;text-align:center}",
    ".payoff-explorer th{background:var(--mw-panel-bg,#f6f8fa);font-weight:600;color:var(--mw-text,#24292e)}",
    ".payoff-explorer input[type=number]{width:64px}",
    ".payoff-explorer .pmx-strat{width:90px;font-weight:600;text-align:center}",
    ".payoff-explorer .pmx-player{width:130px;font-weight:600}",
    ".payoff-explorer td.pmx-nash{background:var(--mw-success-bg,#dafbe1);box-shadow:inset 0 0 0 2px var(--mw-success,#1a7f37)}",
    ".payoff-explorer input.pmx-br{font-weight:700;text-decoration:underline}",
    ".payoff-explorer .pmx-nash-tag{display:block;font-size:0.72rem;color:var(--mw-success,#1a7f37);font-weight:700}",
    ".payoff-explorer .pmx-results{margin-top:0.75rem}",
    ".payoff-explorer .pmx-results ul{margin:0.25rem 0 0.25rem 1.1rem;padding:0}",
    ".payoff-explorer .pmx-caption{font-size:0.85rem;color:var(--mw-muted,#586069);margin:0.25rem 0}",
    ".payoff-explorer select{margin:4px 0}",
    "@media (max-width:480px){.payoff-explorer .pmx-player{width:96px}.payoff-explorer .pmx-strat{width:72px}.payoff-explorer input[type=number]{width:52px}}"
  ].join("\n");

  function injectStyle(doc) {
    if (doc.getElementById(STYLE_ID)) return;
    var style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent = CSS;
    doc.head.appendChild(style);
  }

  function el(doc, tag, text) {
    var node = doc.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function initExplorer(root) {
    if (root.getAttribute("data-payoff-explorer-ready")) return;
    root.setAttribute("data-payoff-explorer-ready", "1");
    var doc = root.ownerDocument;
    injectStyle(doc);
    var config;
    try {
      config = JSON.parse(root.getAttribute("data-config") || "{}");
    } catch (err) {
      return; // keep the static fallback
    }
    var state = {
      title: config.title || "This page's game",
      rowPlayer: config.rowPlayer || "Player 1",
      colPlayer: config.colPlayer || "Player 2",
      rowStrategies: (config.rowStrategies || ["A", "B"]).slice(),
      colStrategies: (config.colStrategies || ["C", "D"]).slice(),
      cells: (config.cells || [[3, 3], [0, 5], [5, 0], [1, 1]]).map(function (c) {
        return [Number(c[0]) || 0, Number(c[1]) || 0];
      })
    };

    root.innerHTML = "";

    var presetSelect = el(doc, "select");
    var ownOption = el(doc, "option", state.title);
    ownOption.value = "__page__";
    presetSelect.appendChild(ownOption);
    Object.keys(PRESETS).forEach(function (key) {
      var opt = el(doc, "option", PRESETS[key].title);
      opt.value = key;
      presetSelect.appendChild(opt);
    });
    var presetLabel = el(doc, "label", "Preset: ");
    presetLabel.appendChild(presetSelect);
    root.appendChild(presetLabel);

    var table = el(doc, "table");
    var thead = el(doc, "thead");
    var headRow = el(doc, "tr");
    headRow.appendChild(el(doc, "th"));
    var colPlayerCell = el(doc, "th");
    colPlayerCell.colSpan = 2;
    var colPlayerInput = el(doc, "input");
    colPlayerInput.type = "text";
    colPlayerInput.className = "pmx-player";
    colPlayerInput.value = state.colPlayer;
    colPlayerCell.appendChild(colPlayerInput);
    headRow.appendChild(colPlayerCell);
    thead.appendChild(headRow);
    var stratHeadRow = el(doc, "tr");
    stratHeadRow.appendChild(el(doc, "th"));
    var colStratInputs = state.colStrategies.map(function (name) {
      var th = el(doc, "th");
      var input = el(doc, "input");
      input.type = "text";
      input.className = "pmx-strat";
      input.value = name;
      th.appendChild(input);
      stratHeadRow.appendChild(th);
      return input;
    });
    thead.appendChild(stratHeadRow);
    table.appendChild(thead);

    var tbody = el(doc, "tbody");
    var rowPlayerCell = null;
    var rowStratInputs = [];
    var payoffInputs = []; // [i][j] -> [inputU1, inputU2]
    var cellTds = [];
    for (var i = 0; i < 2; i++) {
      var tr = el(doc, "tr");
      var th = el(doc, "th");
      if (i === 0) {
        rowPlayerCell = el(doc, "input");
        rowPlayerCell.type = "text";
        rowPlayerCell.className = "pmx-player";
        rowPlayerCell.value = state.rowPlayer;
        var wrap = el(doc, "div");
        wrap.appendChild(rowPlayerCell);
        th.appendChild(wrap);
      }
      var stratInput = el(doc, "input");
      stratInput.type = "text";
      stratInput.className = "pmx-strat";
      stratInput.value = state.rowStrategies[i];
      th.appendChild(stratInput);
      rowStratInputs.push(stratInput);
      tr.appendChild(th);
      payoffInputs.push([]);
      cellTds.push([]);
      for (var j = 0; j < 2; j++) {
        var td = el(doc, "td");
        var in1 = el(doc, "input");
        in1.type = "number";
        in1.step = "any";
        in1.value = state.cells[i * 2 + j][0];
        var in2 = el(doc, "input");
        in2.type = "number";
        in2.step = "any";
        in2.value = state.cells[i * 2 + j][1];
        td.appendChild(document.createTextNode("("));
        td.appendChild(in1);
        td.appendChild(document.createTextNode(", "));
        td.appendChild(in2);
        td.appendChild(document.createTextNode(")"));
        var tag = el(doc, "span", "Nash equilibrium");
        tag.className = "pmx-nash-tag";
        tag.style.display = "none";
        td.appendChild(tag);
        tr.appendChild(td);
        payoffInputs[i].push([in1, in2]);
        cellTds[i].push({ td: td, tag: tag });
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    root.appendChild(table);

    var caption = el(doc, "p");
    caption.className = "pmx-caption";
    root.appendChild(caption);

    var results = el(doc, "div");
    results.className = "pmx-results";
    root.appendChild(results);

    function readState() {
      state.rowPlayer = rowPlayerCell.value || "Player 1";
      state.colPlayer = colPlayerInput.value || "Player 2";
      state.rowStrategies = rowStratInputs.map(function (inp, idx) {
        return inp.value || (idx === 0 ? "A" : "B");
      });
      state.colStrategies = colStratInputs.map(function (inp, idx) {
        return inp.value || (idx === 0 ? "C" : "D");
      });
      for (var i = 0; i < 2; i++) {
        for (var j = 0; j < 2; j++) {
          state.cells[i * 2 + j] = [
            parseFloat(payoffInputs[i][j][0].value) || 0,
            parseFloat(payoffInputs[i][j][1].value) || 0
          ];
        }
      }
    }

    function render() {
      readState();
      var game = fromCells(state.cells);
      var a = analyze(game);
      caption.textContent =
        "In each cell, the first number is " + state.rowPlayer +
        "'s payoff and the second is " + state.colPlayer +
        "'s. Bold underlined payoffs are best responses; a green cell is a Nash equilibrium.";

      for (var i = 0; i < 2; i++) {
        for (var j = 0; j < 2; j++) {
          var isNash = a.pureNash.some(function (cell) {
            return cell[0] === i && cell[1] === j;
          });
          cellTds[i][j].td.className = isNash ? "pmx-nash" : "";
          cellTds[i][j].tag.style.display = isNash ? "block" : "none";
          payoffInputs[i][j][0].className =
            a.brRow[j].indexOf(i) >= 0 ? "pmx-br" : "";
          payoffInputs[i][j][1].className =
            a.brCol[i].indexOf(j) >= 0 ? "pmx-br" : "";
        }
      }

      var lines = [];
      function brLine(player, strats, otherStrats, br) {
        var parts = [];
        for (var o = 0; o < 2; o++) {
          var names = br[o].map(function (s) { return strats[s]; }).join(" and ");
          parts.push("against " + otherStrats[o] + ": " + names);
        }
        return player + "'s best responses \u2014 " + parts.join("; ") + ".";
      }
      lines.push(brLine(state.rowPlayer, state.rowStrategies, state.colStrategies, a.brRow));
      lines.push(brLine(state.colPlayer, state.colStrategies, state.rowStrategies, a.brCol));

      if (a.pureNash.length > 0) {
        var nashText = a.pureNash.map(function (cell) {
          return "(" + state.rowStrategies[cell[0]] + ", " + state.colStrategies[cell[1]] + ")";
        }).join(", ");
        lines.push("Pure-strategy Nash equilibria: " + nashText + ".");
      } else {
        lines.push("Pure-strategy Nash equilibria: none.");
      }

      function domLines(player, strats, dom) {
        var out = [];
        for (var s = 0; s < 2; s++) {
          if (dom.dominated[s]) {
            out.push(
              player + "'s strategy " + strats[s] + " is " +
              dom.dominated[s].kind + "ly dominated by " + strats[dom.dominated[s].by] + "."
            );
          }
          if (dom.dominates[s]) {
            out.push(
              player + "'s strategy " + strats[s] + " is " +
              dom.dominates[s].kind + "ly dominant."
            );
          }
        }
        return out;
      }
      var dLines = domLines(state.rowPlayer, state.rowStrategies, a.rowDominance)
        .concat(domLines(state.colPlayer, state.colStrategies, a.colDominance));
      if (dLines.length > 0) {
        lines = lines.concat(dLines);
      } else {
        lines.push("No strategy is dominated.");
      }

      var m = a.mixed;
      if (m.exists) {
        lines.push(
          "Mixed-strategy Nash equilibrium: " + state.rowPlayer + " plays " +
          state.rowStrategies[0] + " with probability " + fmtProb(m.p) +
          " and " + state.rowStrategies[1] + " with probability " + fmtProb(1 - m.p) +
          "; " + state.colPlayer + " plays " + state.colStrategies[0] +
          " with probability " + fmtProb(m.q) + " and " + state.colStrategies[1] +
          " with probability " + fmtProb(1 - m.q) + "."
        );
        var rowVs0 = m.q * game.u1[0][0] + (1 - m.q) * game.u1[0][1];
        var rowVs1 = m.q * game.u1[1][0] + (1 - m.q) * game.u1[1][1];
        lines.push(
          "Why: this mix of " + state.colPlayer + " makes " + state.rowPlayer +
          " indifferent \u2014 " + state.rowStrategies[0] + " yields " + fmtNum(rowVs0) +
          " and " + state.rowStrategies[1] + " yields " + fmtNum(rowVs1) +
          "; the mix of " + state.rowPlayer + " does the same for " + state.colPlayer +
          ", who gets " + fmtNum(m.colPayoff) + " from either strategy."
        );
      } else {
        var reason = "";
        if (a.rowDominance.dominates[0] && a.rowDominance.dominates[0].kind === "strict" ||
            a.rowDominance.dominates[1] && a.rowDominance.dominates[1].kind === "strict") {
          reason = " " + state.rowPlayer + " has a strictly dominant strategy and never mixes.";
        } else if (a.colDominance.dominates[0] && a.colDominance.dominates[0].kind === "strict" ||
                   a.colDominance.dominates[1] && a.colDominance.dominates[1].kind === "strict") {
          reason = " " + state.colPlayer + " has a strictly dominant strategy and never mixes.";
        } else if (m.qRaw !== null && (m.qRaw <= 0 || m.qRaw >= 1)) {
          reason = " Making " + state.rowPlayer + " indifferent would need " +
            state.colPlayer + " to play " + state.colStrategies[0] +
            " with probability " + fmtNum(m.qRaw) + ", outside [0, 1].";
        } else if (m.pRaw !== null && (m.pRaw <= 0 || m.pRaw >= 1)) {
          reason = " Making " + state.colPlayer + " indifferent would need " +
            state.rowPlayer + " to play " + state.rowStrategies[0] +
            " with probability " + fmtNum(m.pRaw) + ", outside [0, 1].";
        }
        lines.push("No fully mixed Nash equilibrium." + reason);
      }

      results.innerHTML = "";
      var ul = el(doc, "ul");
      lines.forEach(function (line) {
        ul.appendChild(el(doc, "li", line));
      });
      results.appendChild(ul);
    }

    root.addEventListener("input", render);
    presetSelect.addEventListener("change", function () {
      var key = presetSelect.value;
      var preset = key === "__page__" ? config : PRESETS[key];
      if (!preset) return;
      rowPlayerCell.value = preset.rowPlayer || "Player 1";
      colPlayerInput.value = preset.colPlayer || "Player 2";
      (preset.rowStrategies || []).forEach(function (name, idx) {
        rowStratInputs[idx].value = name;
      });
      (preset.colStrategies || []).forEach(function (name, idx) {
        colStratInputs[idx].value = name;
      });
      (preset.cells || []).forEach(function (cell, idx) {
        var i = Math.floor(idx / 2);
        var j = idx % 2;
        payoffInputs[i][j][0].value = cell[0];
        payoffInputs[i][j][1].value = cell[1];
      });
      render();
    });
    render();
  }

  function initAll() {
    if (typeof document === "undefined") return;
    var roots = document.querySelectorAll("[data-payoff-explorer]");
    for (var i = 0; i < roots.length; i++) initExplorer(roots[i]);
  }

  var core = {
    fromCells: fromCells,
    analyze: analyze,
    bestResponsesTo: bestResponsesTo,
    dominanceFor: dominanceFor,
    solveMix: solveMix,
    fmtNum: fmtNum,
    fmtProb: fmtProb,
    PRESETS: PRESETS,
    initAll: initAll
  };

  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiPayoffExplorer = core;

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initAll);
    } else {
      initAll();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
