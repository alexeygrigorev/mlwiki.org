/* MLWiki linear programming visualizer (2 variables).
 * Dependency-free. Draws the feasible region of
 *   maximize c1 x + c2 y  subject to  a1 x + a2 y <= b (per constraint),
 *   x, y >= 0,
 * shades the region, draws objective level lines and marks the optimal
 * vertex. The geometry core is exported when loaded in Node so the
 * published optima can be checked against scipy.optimize.linprog.
 */
(function (global) {
  "use strict";

  var EPS = 1e-9;

  var PRESETS = [
    {
      id: "wyndor",
      name: "Wyndor Glass Co.",
      c: [3, 5],
      cons: [
        { a: [1, 0], b: 4, on: true },
        { a: [0, 2], b: 12, on: true },
        { a: [3, 2], b: 18, on: true }
      ]
    },
    {
      id: "twores",
      name: "Two products, two resources",
      c: [40, 30],
      cons: [
        { a: [1, 2], b: 12, on: true },
        { a: [2, 1], b: 16, on: true },
        { a: [1, 0], b: 100, on: false }
      ]
    }
  ];

  function activeCons(cons) {
    return cons.filter(function (k) { return k.on; });
  }

  function feasiblePoint(p, cons) {
    if (p[0] < -1e-7 || p[1] < -1e-7) return false;
    for (var i = 0; i < cons.length; i++) {
      if (cons[i].a[0] * p[0] + cons[i].a[1] * p[1] > cons[i].b + 1e-7) return false;
    }
    return true;
  }

  function intersect(l1, l2) {
    // lines as [a1, a2, b] meaning a1 x + a2 y = b
    var det = l1[0] * l2[1] - l2[0] * l1[1];
    if (Math.abs(det) < 1e-12) return null;
    return [
      (l1[2] * l2[1] - l2[2] * l1[1]) / det,
      (l1[0] * l2[2] - l2[0] * l1[2]) / det
    ];
  }

  /* Vertices of the feasible region: pairwise line intersections
   * (constraint boundaries, x = 0, y = 0) that are feasible. */
  function vertices(c, cons) {
    var lines = cons.map(function (k) { return [k.a[0], k.a[1], k.b]; });
    lines.push([1, 0, 0]);
    lines.push([0, 1, 0]);
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      for (var j = i + 1; j < lines.length; j++) {
        var p = intersect(lines[i], lines[j]);
        if (p && feasiblePoint(p, cons)) {
          p = [Math.max(0, p[0]), Math.max(0, p[1])];
          var dup = false;
          for (var t = 0; t < out.length; t++) {
            if (Math.abs(out[t][0] - p[0]) < 1e-7 && Math.abs(out[t][1] - p[1]) < 1e-7) dup = true;
          }
          if (!dup) out.push(p);
        }
      }
    }
    return out;
  }

  /* Is the objective unbounded over the recession cone
   * {d >= 0 : A d <= 0}? Checked exactly on the segment d1 + d2 = 1. */
  function objectiveUnbounded(c, cons) {
    var cand = [[1, 0], [0, 1]];
    for (var i = 0; i < cons.length; i++) {
      var a = cons[i].a;
      // a.d = 0 with d1 + d2 = 1  ->  d1 = a2 / (a2 - a1) when defined
      var denom = a[1] - a[0];
      if (Math.abs(denom) > 1e-12) {
        var d1 = a[1] / denom;
        var d = [d1, 1 - d1];
        if (d[0] >= -1e-9 && d[1] >= -1e-9) cand.push(d);
      }
    }
    for (var t = 0; t < cand.length; t++) {
      var d = cand[t];
      if (d[0] < -1e-9 || d[1] < -1e-9) continue;
      var ok = true;
      for (var k = 0; k < cons.length; k++) {
        if (cons[k].a[0] * d[0] + cons[k].a[1] * d[1] > 1e-9) { ok = false; break; }
      }
      if (ok && c[0] * d[0] + c[1] * d[1] > 1e-9) return true;
    }
    return false;
  }

  function analyzeLP(c, cons) {
    var act = activeCons(cons);
    var verts = vertices(c, act);
    if (verts.length === 0) {
      return { feasible: false, unbounded: false, optimum: null, vertices: [] };
    }
    var unb = objectiveUnbounded(c, act);
    var best = null, bestZ = -Infinity;
    for (var i = 0; i < verts.length; i++) {
      var z = c[0] * verts[i][0] + c[1] * verts[i][1];
      if (z > bestZ) { bestZ = z; best = verts[i]; }
    }
    return {
      feasible: true,
      unbounded: unb,
      optimum: unb ? null : { point: best, z: bestZ },
      vertices: verts
    };
  }

  /* Feasible polygon clipped to the square [0, V] x [0, V]
   * (Sutherland–Hodgman half-plane clipping), for drawing only. */
  function clippedPolygon(cons, V) {
    var poly = [[0, 0], [V, 0], [V, V], [0, V]];
    var planes = cons.map(function (k) { return [k.a[0], k.a[1], k.b]; });
    for (var i = 0; i < planes.length; i++) {
      var pl = planes[i];
      var next = [];
      for (var t = 0; t < poly.length; t++) {
        var cur = poly[t];
        var prv = poly[(t + poly.length - 1) % poly.length];
        var curIn = pl[0] * cur[0] + pl[1] * cur[1] <= pl[2] + 1e-9;
        var prvIn = pl[0] * prv[0] + pl[1] * prv[1] <= pl[2] + 1e-9;
        if (curIn) {
          if (!prvIn) {
            var f = (pl[2] - (pl[0] * prv[0] + pl[1] * prv[1])) /
                    (pl[0] * (cur[0] - prv[0]) + pl[1] * (cur[1] - prv[1]));
            next.push([prv[0] + f * (cur[0] - prv[0]), prv[1] + f * (cur[1] - prv[1])]);
          }
          next.push(cur);
        } else if (prvIn) {
          var f2 = (pl[2] - (pl[0] * prv[0] + pl[1] * prv[1])) /
                   (pl[0] * (cur[0] - prv[0]) + pl[1] * (cur[1] - prv[1]));
          next.push([prv[0] + f2 * (cur[0] - prv[0]), prv[1] + f2 * (cur[1] - prv[1])]);
        }
      }
      poly = next;
      if (poly.length === 0) break;
    }
    return poly;
  }

  var api = { analyzeLP: analyzeLP, clippedPolygon: clippedPolygon, PRESETS: PRESETS };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  global.MLWikiLPViz = api;

  /* ---------------- Browser UI ---------------- */
  if (typeof document === "undefined") return;

  function fmt(x) {
    if (Math.abs(x) < 5e-13) x = 0;
    if (Math.abs(x - Math.round(x)) < 1e-9) return String(Math.round(x));
    return String(parseFloat(x.toFixed(4)));
  }

  function el(tag, text) {
    var e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function buildViz(root) {
    var presetId = root.getAttribute("data-preset") || "wyndor";
    var preset = PRESETS[0];
    PRESETS.forEach(function (p) { if (p.id === presetId) preset = p; });
    var state = {
      c: preset.c.slice(),
      cons: preset.cons.map(function (k) { return { a: k.a.slice(), b: k.b, on: k.on }; })
    };

    var style = document.createElement("style");
    style.textContent = ".mllp{border:1px solid #bbb;padding:12px;margin:12px 0;overflow-x:auto}" +
      ".mllp input[type=number]{width:60px}.mllp .mllp-status{margin:8px 0;font-weight:bold}" +
      ".mllp canvas{max-width:100%;height:auto;background:#fff}";
    document.head.appendChild(style);

    var grid = el("div");
    var canvas = document.createElement("canvas");
    canvas.width = 560;
    canvas.height = 440;
    var status = el("div");
    status.className = "mllp-status";
    root.appendChild(grid);
    root.appendChild(canvas);
    root.appendChild(status);

    function numInput(val, onchange) {
      var inp = document.createElement("input");
      inp.type = "number";
      inp.step = "any";
      inp.value = String(val);
      inp.addEventListener("input", function () {
        var v = parseFloat(inp.value);
        onchange(isNaN(v) ? 0 : v);
        draw();
      });
      return inp;
    }

    function buildGrid() {
      grid.innerHTML = "";
      var t = el("table");
      var objRow = el("tr");
      objRow.appendChild(el("td", "max z ="));
      var td1 = el("td"); td1.appendChild(numInput(state.c[0], function (v) { state.c[0] = v; }));
      var td2 = el("td"); td2.appendChild(numInput(state.c[1], function (v) { state.c[1] = v; }));
      objRow.appendChild(td1);
      objRow.appendChild(el("td", "x +"));
      objRow.appendChild(td2);
      objRow.appendChild(el("td", "y"));
      t.appendChild(objRow);
      state.cons.forEach(function (k, i) {
        var tr = el("tr");
        var chk = document.createElement("input");
        chk.type = "checkbox";
        chk.checked = k.on;
        chk.addEventListener("change", function () { k.on = chk.checked; draw(); });
        var tdc = el("td"); tdc.appendChild(chk);
        tr.appendChild(tdc);
        var ta = el("td"); ta.appendChild(numInput(k.a[0], function (v) { k.a[0] = v; }));
        var tb = el("td"); tb.appendChild(numInput(k.a[1], function (v) { k.a[1] = v; }));
        var tv = el("td"); tv.appendChild(numInput(k.b, function (v) { k.b = v; }));
        tr.appendChild(ta);
        tr.appendChild(el("td", "x +"));
        tr.appendChild(tb);
        tr.appendChild(el("td", "y ≤"));
        tr.appendChild(tv);
        t.appendChild(tr);
      });
      grid.appendChild(t);
    }

    function viewSize(res) {
      var v = 10;
      state.cons.forEach(function (k) {
        if (!k.on) return;
        if (k.a[0] > 0 && k.b > 0) v = Math.max(v, k.b / k.a[0]);
        if (k.a[1] > 0 && k.b > 0) v = Math.max(v, k.b / k.a[1]);
      });
      if (res.optimum) {
        v = Math.max(v, res.optimum.point[0] * 1.15, res.optimum.point[1] * 1.15);
      }
      return Math.min(60, Math.ceil(v * 1.15));
    }

    function draw() {
      var res = analyzeLP(state.c, state.cons);
      var V = viewSize(res);
      var ctx = canvas.getContext("2d");
      var W = canvas.width, H = canvas.height;
      var padL = 36, padB = 28, padT = 12, padR = 12;
      var plotW = W - padL - padR, plotH = H - padT - padB;
      function X(x) { return padL + (x / V) * plotW; }
      function Y(y) { return padT + plotH - (y / V) * plotH; }
      ctx.clearRect(0, 0, W, H);
      // gridlines
      var step = V <= 15 ? 1 : (V <= 30 ? 2 : 5);
      ctx.strokeStyle = "#e3e3e3";
      ctx.fillStyle = "#666";
      ctx.font = "10px sans-serif";
      ctx.lineWidth = 1;
      for (var g = 0; g <= V; g += step) {
        ctx.beginPath(); ctx.moveTo(X(g), Y(0)); ctx.lineTo(X(g), Y(V)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(X(0), Y(g)); ctx.lineTo(X(V), Y(g)); ctx.stroke();
        ctx.fillText(String(g), X(g) - 3, H - padB + 14);
        if (g > 0) ctx.fillText(String(g), 8, Y(g) + 3);
      }
      // feasible region
      var act = activeCons(state.cons);
      var poly = clippedPolygon(act, V);
      if (poly.length > 2) {
        ctx.beginPath();
        poly.forEach(function (p, i) {
          if (i === 0) ctx.moveTo(X(p[0]), Y(p[1])); else ctx.lineTo(X(p[0]), Y(p[1]));
        });
        ctx.closePath();
        ctx.fillStyle = "rgba(70,130,200,0.25)";
        ctx.fill();
        ctx.strokeStyle = "rgba(70,130,200,0.8)";
        ctx.stroke();
      }
      // constraint lines
      ctx.strokeStyle = "#999";
      act.forEach(function (k) {
        var a = k.a, b = k.b;
        var pts = [];
        if (Math.abs(a[1]) > 1e-12) {
          pts.push([0, b / a[1]]);
          pts.push([V, (b - a[0] * V) / a[1]]);
        }
        if (Math.abs(a[0]) > 1e-12) {
          pts.push([b / a[0], 0]);
          pts.push([(b - a[1] * V) / a[0], V]);
        }
        // draw the longest in-box segment among candidate boundary points
        var inside = pts.filter(function (p) { return p[0] >= -0.01 && p[0] <= V + 0.01 && p[1] >= -0.01 && p[1] <= V + 0.01; });
        if (inside.length >= 2) {
          ctx.beginPath();
          ctx.moveTo(X(Math.max(0, Math.min(V, inside[0][0]))), Y(Math.max(0, Math.min(V, inside[0][1]))));
          ctx.lineTo(X(Math.max(0, Math.min(V, inside[1][0]))), Y(Math.max(0, Math.min(V, inside[1][1]))));
          ctx.stroke();
        }
      });
      // axes
      ctx.strokeStyle = "#333";
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(V), Y(0)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(0), Y(V)); ctx.stroke();
      ctx.fillStyle = "#333";
      ctx.font = "12px sans-serif";
      ctx.fillText("x", W - padR - 4, H - padB + 14);
      ctx.fillText("y", 8, padT + 2);
      // objective level lines + optimum
      if (res.feasible && res.optimum) {
        var z = res.optimum.z;
        ctx.strokeStyle = "#c0392b";
        ctx.setLineDash([5, 4]);
        [z, z / 2].forEach(function (zz) {
          if (zz <= 0) return;
          var c = state.c;
          var p1, p2;
          if (Math.abs(c[1]) > 1e-12) { p1 = [0, zz / c[1]]; p2 = [V, (zz - c[0] * V) / c[1]]; }
          else { p1 = [zz / c[0], 0]; p2 = [zz / c[0], V]; }
          ctx.beginPath();
          ctx.moveTo(X(p1[0]), Y(Math.max(0, Math.min(V, p1[1]))));
          ctx.lineTo(X(p2[0]), Y(Math.max(0, Math.min(V, p2[1]))));
          ctx.stroke();
        });
        ctx.setLineDash([]);
        var op = res.optimum.point;
        ctx.fillStyle = "#c0392b";
        ctx.beginPath();
        ctx.arc(X(op[0]), Y(op[1]), 5, 0, 2 * Math.PI);
        ctx.fill();
        ctx.font = "12px sans-serif";
        ctx.fillText("(" + fmt(op[0]) + ", " + fmt(op[1]) + "), z = " + fmt(z),
          Math.min(X(op[0]) + 9, W - 150), Math.max(Y(op[1]) - 8, 14));
        status.textContent = "Optimal vertex: (" + fmt(op[0]) + ", " + fmt(op[1]) + "), z = " + fmt(z) + ".";
      } else if (!res.feasible) {
        status.textContent = "The feasible region is empty: no point satisfies all constraints with x, y ≥ 0.";
      } else if (res.unbounded) {
        status.textContent = "The feasible region is non-empty but the objective is unbounded: z grows without limit along the shaded region.";
      } else {
        status.textContent = "";
      }
    }

    buildGrid();
    draw();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var mounts = document.querySelectorAll(".mlwiki-lp-visualizer");
    for (var i = 0; i < mounts.length; i++) buildViz(mounts[i]);
  });
})(typeof window !== "undefined" ? window : globalThis);
