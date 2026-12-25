/* MLWiki vector clock stepper. Dependency-free. Core exported for Node. */
(function (global) {
  "use strict";
  var N = 3;
  function copy(v) { return v.slice(); }
  function formatClock(v) { return "(" + v.join(", ") + ")"; }
  function checkProcess(p) {
    if (typeof p !== "number" || p < 0 || p >= N || Math.floor(p) !== p) throw new Error("bad process " + p);
  }
  // Page definitions: v1 < v2 iff v1[i] <= v2[i] for all i and v1[j] < v2[j]
  // for at least one j; concurrent iff some i, j have v1[i] < v2[i] and
  // v1[j] > v2[j]; equal iff all entries are equal.
  function compare(v1, v2) {
    var less = false, greater = false;
    for (var i = 0; i < v1.length; i++) {
      if (v1[i] < v2[i]) less = true;
      if (v1[i] > v2[i]) greater = true;
    }
    if (!less && !greater) return "equal";
    if (less && !greater) return "before";
    if (greater && !less) return "after";
    return "concurrent";
  }
  function verdict(events, idA, idB) {
    var a = null, b = null, i;
    for (i = 0; i < events.length; i++) {
      if (events[i].id === idA) a = events[i];
      if (events[i].id === idB) b = events[i];
    }
    if (!a || !b) throw new Error("unknown event id");
    return compare(a.clockAfter, b.clockAfter);
  }
  function createSim() {
    var clocks, events, messages, nextEventId, nextMessageId;
    function reset() {
      clocks = [];
      for (var i = 0; i < N; i++) clocks.push([0, 0, 0]);
      events = [];
      messages = [];
      nextEventId = 1;
      nextMessageId = 1;
    }
    reset();
    function record(process, kind, detail) {
      var ev = { id: nextEventId++, process: process, kind: kind, clockAfter: copy(clocks[process]), detail: detail };
      events.push(ev);
      return ev;
    }
    function internal(p) {
      checkProcess(p);
      clocks[p][p] += 1;
      return record(p, "internal", "internal event at P" + (p + 1));
    }
    function send(p, q) {
      checkProcess(p); checkProcess(q);
      if (p === q) throw new Error("send needs two different processes");
      clocks[p][p] += 1;
      var msg = { id: nextMessageId++, from: p, to: q, clock: copy(clocks[p]) };
      messages.push(msg);
      record(p, "send", "P" + (p + 1) + " \u2192 P" + (q + 1) + ", message m" + msg.id);
      return msg;
    }
    function receive(msgId) {
      var idx = -1, i;
      for (i = 0; i < messages.length; i++) if (messages[i].id === msgId) idx = i;
      if (idx < 0) throw new Error("unknown message " + msgId);
      var msg = messages[idx];
      messages.splice(idx, 1);
      var q = msg.to;
      // Standard rule: elementwise max with the message clock first,
      // then increment the receiver's own entry.
      for (i = 0; i < N; i++) clocks[q][i] = Math.max(clocks[q][i], msg.clock[i]);
      clocks[q][q] += 1;
      return record(q, "receive", "P" + (msg.from + 1) + " \u2192 P" + (q + 1) + ", message m" + msg.id);
    }
    return {
      internal: internal,
      send: send,
      receive: receive,
      reset: reset,
      get clocks() { return clocks.map(copy); },
      get events() { return events.slice(); },
      get messages() { return messages.slice(); }
    };
  }
  // Preset modelled on the page's Example. Page mapping: Sx = P1, Sy = P2,
  // Sz = P3. The page uses sparse clocks and a read carries a version to
  // another server without an increment at the source; here each transfer is
  // an explicit send (which increments the sender) plus a receive, so the
  // dense clock values differ from the page's sparse ones while the ordering
  // relations are the page's: D1 < D2 < D3, D2 < D4, D3 and D4 concurrent,
  // and the merge at P1 after both D3 and D4.
  // "msg" in a receive op is the 0-based index of the message in creation order.
  var PRESET_OPS = [
    { op: "internal", p: 0 },              // D1: write at Sx
    { op: "internal", p: 0 },              // D2: read D1, write at Sx
    { op: "send", p: 0, q: 1 },            // D2 sent to Sy
    { op: "send", p: 0, q: 2 },            // D2 sent to Sz
    { op: "receive", msg: 0 },             // D3: read D2, write at Sy
    { op: "receive", msg: 1 },             // D4: read D2, write at Sz (concurrent with D3)
    { op: "send", p: 1, q: 0 },            // D3 sent back to Sx
    { op: "send", p: 2, q: 0 },            // D4 sent back to Sx
    { op: "receive", msg: 2 },             // Sx takes in D3
    { op: "receive", msg: 3 }              // merge: Sx writes the merged version
  ];
  function runOps(sim, ops) {
    var created = [];
    ops.forEach(function (o) {
      if (o.op === "internal") sim.internal(o.p);
      else if (o.op === "send") created.push(sim.send(o.p, o.q).id);
      else if (o.op === "receive") sim.receive(created[o.msg]);
      else throw new Error("unknown op " + o.op);
    });
    return sim;
  }
  function runPreset(sim) { return runOps(sim, PRESET_OPS); }
  var core = { createSim: createSim, compare: compare, verdict: verdict, formatClock: formatClock, PRESET_OPS: PRESET_OPS, runOps: runOps, runPreset: runPreset, N: N };
  if (typeof module !== "undefined" && module.exports) module.exports = core;
  global.MLWikiVectorClock = core;
  if (typeof document === "undefined") return;
  function verdictText(sim, idA, idB) {
    var evs = sim.events, a = null, b = null, i;
    for (i = 0; i < evs.length; i++) {
      if (evs[i].id === idA) a = evs[i];
      if (evs[i].id === idB) b = evs[i];
    }
    if (!a || !b) return "Add at least two events to compare.";
    var r = compare(a.clockAfter, b.clockAfter), head = "e" + a.id + " " + formatClock(a.clockAfter) + ", e" + b.id + " " + formatClock(b.clockAfter) + ": ";
    if (r === "before") return head + "e" + a.id + " happens before e" + b.id + ".";
    if (r === "after") return head + "e" + a.id + " happens after e" + b.id + ".";
    if (r === "concurrent") return head + "e" + a.id + " and e" + b.id + " are concurrent.";
    return head + "e" + a.id + " and e" + b.id + " have equal clocks.";
  }
  function init(root) {
    var sim = createSim();
    var lanesEl = root.querySelector(".vc-lanes");
    var msgsEl = root.querySelector(".vc-messages");
    var logEl = root.querySelector(".vc-log");
    var selA = root.querySelector(".vc-a");
    var selB = root.querySelector(".vc-b");
    var out = root.querySelector(".vc-verdict");
    function render() {
      var clocks = sim.clocks, evs = sim.events, msgs = sim.messages, p, j;
      lanesEl.innerHTML = "";
      for (p = 0; p < N; p++) {
        var lane = document.createElement("div");
        lane.className = "vc-lane";
        var h = document.createElement("p");
        h.textContent = "P" + (p + 1) + ": " + formatClock(clocks[p]);
        lane.appendChild(h);
        var bi = document.createElement("button");
        bi.type = "button"; bi.textContent = "Internal event";
        bi.setAttribute("data-act", "internal"); bi.setAttribute("data-p", String(p));
        lane.appendChild(bi);
        for (j = 0; j < N; j++) {
          if (j === p) continue;
          var bs = document.createElement("button");
          bs.type = "button"; bs.textContent = "Send to P" + (j + 1);
          bs.setAttribute("data-act", "send"); bs.setAttribute("data-p", String(p)); bs.setAttribute("data-q", String(j));
          lane.appendChild(bs);
        }
        lanesEl.appendChild(lane);
      }
      msgsEl.innerHTML = "";
      if (!msgs.length) { msgsEl.textContent = "No pending messages."; }
      msgs.forEach(function (m) {
        var row = document.createElement("p");
        row.textContent = "m" + m.id + ": P" + (m.from + 1) + " \u2192 P" + (m.to + 1) + ", clock " + formatClock(m.clock) + " ";
        var bd = document.createElement("button");
        bd.type = "button"; bd.textContent = "Deliver";
        bd.setAttribute("data-act", "deliver"); bd.setAttribute("data-msg", String(m.id));
        row.appendChild(bd);
        msgsEl.appendChild(row);
      });
      logEl.innerHTML = "";
      evs.forEach(function (ev) {
        var li = document.createElement("li");
        li.textContent = "e" + ev.id + " \u2014 P" + (ev.process + 1) + " " + ev.kind + " (" + ev.detail + "): " + formatClock(ev.clockAfter);
        logEl.appendChild(li);
      });
      var prevA = selA.value, prevB = selB.value;
      [selA, selB].forEach(function (sel) { sel.innerHTML = ""; });
      evs.forEach(function (ev) {
        [selA, selB].forEach(function (sel) {
          var opt = document.createElement("option");
          opt.value = String(ev.id); opt.textContent = "e" + ev.id + " (P" + (ev.process + 1) + " " + ev.kind + ")";
          sel.appendChild(opt);
        });
      });
      if (evs.length) {
        selA.value = prevA && evs.some(function (e) { return String(e.id) === prevA; }) ? prevA : String(evs[0].id);
        selB.value = prevB && evs.some(function (e) { return String(e.id) === prevB; }) ? prevB : String(evs[evs.length - 1].id);
        out.textContent = verdictText(sim, parseInt(selA.value, 10), parseInt(selB.value, 10));
      } else {
        out.textContent = "Add at least two events to compare.";
      }
    }
    root.addEventListener("click", function (e) {
      var t = e.target;
      if (!t.getAttribute || !t.getAttribute("data-act")) return;
      var act = t.getAttribute("data-act");
      try {
        if (act === "internal") sim.internal(parseInt(t.getAttribute("data-p"), 10));
        else if (act === "send") sim.send(parseInt(t.getAttribute("data-p"), 10), parseInt(t.getAttribute("data-q"), 10));
        else if (act === "deliver") sim.receive(parseInt(t.getAttribute("data-msg"), 10));
        else if (act === "preset") { sim.reset(); runPreset(sim); }
        else if (act === "reset") sim.reset();
      } catch (err) { out.textContent = err.message; return; }
      render();
    });
    [selA, selB].forEach(function (sel) { sel.addEventListener("change", render); });
    render();
  }
  document.addEventListener("DOMContentLoaded", function () { document.querySelectorAll("[data-vector-clock]").forEach(init); });
})(typeof window !== "undefined" ? window : globalThis);
