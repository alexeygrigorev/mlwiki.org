/* MLWiki lottery calculator.
 * Dependency-free. Each lottery is a list of (probability, outcome)
 * pairs; every outcome carries a utility, initialised to the outcome
 * itself, so with u(x) = x the calculator shows expected values, and
 * editing the utilities shows how a risk-averse decision maker can
 * rank the lotteries differently (the worked example of Decision
 * Under Risk / Expected Utility Theory).
 * The core is exported when this file is loaded in Node.
 */
(function (global) {
  "use strict";

  var EPS = 1e-9;

  /* outcomes: [[probability, utility], ...] */
  function expectedUtility(outcomes) {
    var s = 0;
    outcomes.forEach(function (o) { s += o[0] * o[1]; });
    return s;
  }
  function probabilitySum(outcomes) {
    var s = 0;
    outcomes.forEach(function (o) { s += o[0]; });
    return s;
  }

  var core = { expectedUtility: expectedUtility, probabilitySum: probabilitySum };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  if (typeof document === "undefined") return;

  function fmt(x) { return String(Math.round(x * 100) / 100); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function init(section) {
    var cfg = JSON.parse(section.getAttribute("data-config"));
    var lotteries = cfg.lotteries.map(function (l) {
      return {
        name: l.name,
        outcomes: l.outcomes.map(function (o) { return { p: o[0], x: o[1], u: o[1] }; })
      };
    });
    var mount = section.querySelector(".lot-mount");
    var out = section.querySelector(".lot-out");

    function renderTable() {
      var h = "";
      lotteries.forEach(function (l, li) {
        h += "<h3>Lottery " + esc(l.name) + "</h3><table><thead><tr>" +
             "<th>probability</th><th>outcome</th><th>utility</th><th></th></tr></thead><tbody>";
        l.outcomes.forEach(function (o, oi) {
          h += '<tr><td><input class="lot-p" data-l="' + li + '" data-o="' + oi +
               '" type="number" step="any" min="0" max="1" value="' + o.p + '"></td>' +
               '<td><input class="lot-x" data-l="' + li + '" data-o="' + oi +
               '" type="number" step="any" value="' + o.x + '"></td>' +
               '<td><input class="lot-u" data-l="' + li + '" data-o="' + oi +
               '" type="number" step="any" value="' + o.u + '"></td>' +
               '<td><button type="button" class="lot-del" data-l="' + li + '" data-o="' + oi +
               '">Remove</button></td></tr>';
        });
        h += '</tbody></table><p><button type="button" class="lot-add" data-l="' + li +
             '">Add outcome</button></p>';
      });
      mount.innerHTML = h;
    }

    function renderResults() {
      var lines = lotteries.map(function (l) {
        var pairs = l.outcomes.map(function (o) { return [o.p, o.u]; });
        return {
          name: l.name,
          eu: expectedUtility(pairs),
          ps: probabilitySum(pairs)
        };
      });
      var h = "<ul>";
      lines.forEach(function (r) {
        h += "<li>" + esc(r.name) + ": expected utility " + fmt(r.eu);
        if (Math.abs(r.ps - 1) > EPS) {
          h += " (warning: the probabilities sum to " + fmt(r.ps) + ", not 1)";
        }
        h += "</li>";
      });
      h += "</ul>";
      var ranked = lines.slice().sort(function (a, b) { return b.eu - a.eu; });
      h += "<p>Ranking: " +
           esc(ranked.map(function (r) { return r.name; }).join(" > ")) + "</p>";
      out.innerHTML = h;
    }

    section.addEventListener("input", function (ev) {
      var t = ev.target;
      var l = +t.getAttribute("data-l"), o = +t.getAttribute("data-o");
      if (isNaN(l) || isNaN(o)) return;
      var v = parseFloat(t.value);
      v = isNaN(v) ? 0 : v;
      if (t.classList.contains("lot-p")) lotteries[l].outcomes[o].p = v;
      else if (t.classList.contains("lot-x")) lotteries[l].outcomes[o].x = v;
      else if (t.classList.contains("lot-u")) lotteries[l].outcomes[o].u = v;
      else return;
      renderResults();
    });
    section.addEventListener("click", function (ev) {
      var t = ev.target;
      var l = +t.getAttribute("data-l"), o = +t.getAttribute("data-o");
      if (t.classList.contains("lot-add")) {
        lotteries[l].outcomes.push({ p: 0, x: 0, u: 0 });
      } else if (t.classList.contains("lot-del")) {
        if (lotteries[l].outcomes.length <= 1) return;
        lotteries[l].outcomes.splice(o, 1);
      } else {
        return;
      }
      renderTable();
      renderResults();
    });

    renderTable();
    renderResults();
  }

  document.querySelectorAll("[data-lottery-calculator]").forEach(init);
})(typeof window !== "undefined" ? window : this);
