/* MLWiki dominance simulator.
 * Dependency-free. The reader steps through the elimination of
 * dominated alternatives on a criteria table: an alternative is
 * dominated when another one is at least as good on every criterion
 * and strictly better on at least one (the definition on the
 * Dominance page). Each criterion is maximised or minimised, and
 * both the values and the directions can be changed.
 * The core is exported when this file is loaded in Node so the
 * elimination can be checked against an independent implementation.
 */
(function (global) {
  "use strict";

  var EPS = 1e-9;

  function dominates(aVals, bVals, dirs) {
    var strict = false;
    for (var i = 0; i < dirs.length; i++) {
      var d = dirs[i] === "max" ? aVals[i] - bVals[i] : bVals[i] - aVals[i];
      if (d < -EPS) return false;
      if (d > EPS) strict = true;
    }
    return strict;
  }

  /* All (dominated, by) index pairs among alts: [{name, values}]. */
  function findDominated(alts, dirs) {
    var pairs = [];
    alts.forEach(function (b, bi) {
      alts.forEach(function (a, ai) {
        if (ai !== bi && dominates(a.values, b.values, dirs)) {
          pairs.push({ dominated: bi, by: ai });
        }
      });
    });
    return pairs;
  }

  function efficientSet(alts, dirs) {
    var dom = {};
    findDominated(alts, dirs).forEach(function (p) { dom[p.dominated] = true; });
    return alts.filter(function (_, i) { return !dom[i]; });
  }

  var core = { dominates: dominates, findDominated: findDominated, efficientSet: efficientSet };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  if (typeof document === "undefined") return;

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function init(section) {
    var cfg = JSON.parse(section.getAttribute("data-config"));
    var criteria = cfg.criteria.map(function (c) { return { name: c.name, dir: c.dir }; });
    var initial = cfg.alternatives.map(function (a) {
      return { name: a.name, values: a.values.slice() };
    });
    var alts, eliminated;

    var mount = section.querySelector(".dom-mount");
    var out = section.querySelector(".dom-out");

    function reset() {
      alts = initial.map(function (a) { return { name: a.name, values: a.values.slice() }; });
      eliminated = [];
      render("The table holds " + alts.length + " alternatives. Step through the elimination.");
    }

    function explain(a, b) {
      var parts = [];
      criteria.forEach(function (c, i) {
        var av = a.values[i], bv = b.values[i];
        var rel;
        if (Math.abs(av - bv) <= EPS) rel = "equal";
        else if (c.dir === "max" ? av > bv : av < bv) rel = c.dir === "max" ? "higher" : "lower";
        else rel = c.dir === "max" ? "lower" : "higher";
        parts.push(c.name + ": " + fmt(av) + " vs " + fmt(bv) + " (" + rel +
                   (rel === "equal" ? "" : c.dir === "max" ? ", higher is better" : ", lower is better") + ")");
      });
      return parts.join("; ");
    }

    function render(status) {
      var dirs = criteria.map(function (c) { return c.dir; });
      var h = "<table><thead><tr><th></th>";
      criteria.forEach(function (c, j) {
        h += '<th>' + esc(c.name) + ' <select class="dom-dir" data-c="' + j + '">' +
             '<option value="max"' + (c.dir === "max" ? " selected" : "") + ">max</option>" +
             '<option value="min"' + (c.dir === "min" ? " selected" : "") + ">min</option>" +
             "</select></th>";
      });
      h += "</tr></thead><tbody>";
      alts.forEach(function (a, i) {
        h += '<tr><th><input class="dom-name" data-r="' + i + '" type="text" value="' +
             esc(a.name) + '" size="9"></th>';
        a.values.forEach(function (v, j) {
          h += '<td><input class="dom-cell" data-r="' + i + '" data-c="' + j +
               '" type="number" step="any" value="' + v + '"></td>';
        });
        h += "</tr>";
      });
      h += "</tbody></table>";
      h += '<p><button type="button" class="dom-step">Eliminate one dominated alternative</button> ' +
           '<button type="button" class="dom-reset">Reset</button></p>';
      if (eliminated.length) {
        h += "<ul>";
        eliminated.forEach(function (e) {
          h += "<li>" + esc(e.name) + " — eliminated, dominated by " + esc(e.by) + "</li>";
        });
        h += "</ul>";
      }
      var eff = efficientSet(alts, dirs).map(function (a) { return a.name; });
      h += "<p>Efficient (Pareto-optimal) set now: " + esc(eff.join(", ")) + "</p>";
      mount.innerHTML = h;
      out.textContent = status;
    }

    section.addEventListener("input", function (ev) {
      var t = ev.target;
      if (t.classList.contains("dom-cell")) {
        var v = parseFloat(t.value);
        alts[+t.getAttribute("data-r")].values[+t.getAttribute("data-c")] = isNaN(v) ? 0 : v;
        eliminated = [];
        render("Values changed — the elimination starts over.");
      } else if (t.classList.contains("dom-name")) {
        alts[+t.getAttribute("data-r")].name = t.value;
      }
    });
    section.addEventListener("change", function (ev) {
      var t = ev.target;
      if (t.classList.contains("dom-dir")) {
        criteria[+t.getAttribute("data-c")].dir = t.value;
        eliminated = [];
        render("Directions changed — the elimination starts over.");
      }
    });
    section.addEventListener("click", function (ev) {
      var t = ev.target;
      if (t.classList.contains("dom-reset")) {
        criteria = cfg.criteria.map(function (c) { return { name: c.name, dir: c.dir }; });
        reset();
      } else if (t.classList.contains("dom-step")) {
        var dirs = criteria.map(function (c) { return c.dir; });
        var pairs = findDominated(alts, dirs);
        if (!pairs.length) {
          render("No other alternative can be eliminated this way.");
          return;
        }
        var p = pairs[0];
        var b = alts[p.dominated], a = alts[p.by];
        eliminated.push({ name: b.name, by: a.name });
        alts.splice(p.dominated, 1);
        render(a.name + " dominates " + b.name + " — " + explain(a, b) +
               ". " + b.name + " is eliminated.");
      }
    });

    reset();
  }

  document.querySelectorAll("[data-dominance-simulator]").forEach(init);
})(typeof window !== "undefined" ? window : this);
