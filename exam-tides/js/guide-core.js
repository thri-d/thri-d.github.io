(function(){
"use strict";
try { const s = JSON.parse(localStorage.getItem("examtides.v2") || "{}"); document.documentElement.dataset.theme = s.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day"); } catch (e) {}

const CFG = window.GUIDE_CFG || {};
const UNITS = CFG.units || [
  [1, "Introduction, Extreme Programming (XP) and Agile Development", "Why Agile, the Manifesto, Scrum and XP, adopting XP, and the Thinking practices."],
  [2, "Collaborating", "Trust, sitting together, real customers, ubiquitous language, stand-ups, coding standards, demos and reporting."],
  [3, "Releasing", "Bug-free release, version control, the ten-minute build, continuous integration, collective ownership and documentation."],
  [4, "Planning", "Vision, release planning, the planning game, risk management, iteration planning, slack, stories and estimating."],
  [5, "Developing", "Incremental requirements, customer tests, TDD, refactoring, incremental design, spikes, performance and exploratory testing."]];
const SRC = (window.GUIDE || []);
const KEY = CFG.key || "examtides.agileguide";
let learned = {}; try { learned = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(learned)); } catch (e) {} };

/* ---------- inline text ---------- */
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/==(.+?)==/g, "<mark>$1</mark>").replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>").replace(/`(.+?)`/g, "<code>$1</code>").replace(/ -- /g, " – ");

/* ---------- diagrams ---------- */
const NS = "http://www.w3.org/2000/svg";
function wrapLines(t, max) { const w = t.split(" "), out = []; let cur = ""; w.forEach(x => { if ((cur + " " + x).trim().length > max && cur) { out.push(cur); cur = x; } else cur = (cur + " " + x).trim(); }); if (cur) out.push(cur); return out; }
function lines(t, max) { return t.split(" / ").map((p, k) => wrapLines(p, max).map(l => [l, k ? "dg-s" : "dg-t"])).flat(); }
function label(x, y, t, cls, max) { const ls = cls === "dg-s" ? wrapLines(t.replace(/ \/ /g, " "), max || 14).map(l => [l, "dg-s"]) : lines(t, max || 14); const h = 14; return ls.map(([l, c], k) => `<text class="${c}" x="${x}" y="${(y - (ls.length - 1) * h / 2 + k * h).toFixed(1)}">${esc(l)}</text>`).join(""); }
const boxH = (t, max) => Math.max(36, lines(t, max).length * 14 + 14);
function arrow(x1, y1, x2, y2) {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 8, w = 4.5;
  const bx = x2 - Math.cos(a) * s, by = y2 - Math.sin(a) * s;
  return `<line class="dg-a" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/><path class="dg-ah" d="M${x2.toFixed(1)} ${y2.toFixed(1)} L${(bx - Math.sin(a) * w).toFixed(1)} ${(by + Math.cos(a) * w).toFixed(1)} L${(bx + Math.sin(a) * w).toFixed(1)} ${(by - Math.cos(a) * w).toFixed(1)} Z"/>`;
}
function cycle(items, center) {
  const n = items.length, big = n > 6, W = big ? 420 : 360, bw = big ? 100 : 118, MX = big ? 12 : 15;
  const hs = items.map(x => boxH(x.replace(/^\*/, ""), MX)), bhMax = Math.max(...hs);
  const rx = big ? 158 : n > 4 ? 122 : 108, ry = big ? 128 : rx, H = 2 * ry + bhMax + 24, cx = W / 2, cy = H / 2;
  const pts = items.map((_, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
  let s = "";
  pts.forEach((p, k) => { const q = pts[(k + 1) % n], h1 = hs[k], h2 = hs[(k + 1) % n]; const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const off = h => Math.min(Math.abs(ux) > 1e-6 ? (bw / 2 + 3) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? (h / 2 + 3) / Math.abs(uy) : 1e9);
    const o1 = off(h1), o2 = off(h2); if (L > o1 + o2 + 6) s += arrow(p[0] + ux * o1, p[1] + uy * o1, q[0] - ux * o2, q[1] - uy * o2); });
  if (center) s += label(cx, cy, center, "dg-s", 16);
  pts.forEach((p, k) => { const hl = items[k].startsWith("*"); const t = hl ? items[k].slice(1) : items[k], h = hs[k]; s += `<rect class="dg-box${hl ? " hl" : ""}" x="${(p[0] - bw / 2).toFixed(1)}" y="${(p[1] - h / 2).toFixed(1)}" width="${bw}" height="${h}" rx="9"/>` + label(p[0], p[1], t, "dg-t", MX); });
  return `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="${esc(items.join(", "))}">${s}</svg>`;
}
function hub(center, items) {
  const n = items.length, W = n > 6 ? 420 : 380, bw = 120, MX = 15;
  const hs = items.map(x => boxH(x, MX)), bhMax = Math.max(...hs);
  const R = n > 6 ? 134 : n === 6 ? 126 : n === 5 ? 132 : 112, ry = R * (n > 4 ? 0.9 : 0.95), H = 2 * ry + bhMax + 20, cx = W / 2, cy = H / 2;
  let s = "", boxes = "";
  items.forEach((it, k) => { const a = -Math.PI / 2 + k * 2 * Math.PI / n, x = cx + R * Math.cos(a), y = cy + ry * Math.sin(a), h = hs[k];
    s += `<line class="dg-a" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    boxes += `<rect class="dg-box" x="${(x - bw / 2).toFixed(1)}" y="${(y - h / 2).toFixed(1)}" width="${bw}" height="${h}" rx="9"/>` + label(x, y, it, "dg-t", MX); });
  const ch = boxH(center, 16);
  return `<svg viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="${esc(center + ": " + items.join(", "))}">${s}<rect class="dg-box hl" x="${cx - 60}" y="${cy - ch / 2}" width="120" height="${ch}" rx="12"/>${label(cx, cy, center, "dg-t", 16)}${boxes}</svg>`;
}
function vflow(items, back) {
  return `<div class="vf">${items.map((t, k) => { const hl = t.startsWith("*"); t = hl ? t.slice(1) : t; const [a, b] = t.split(" ~ "); return (k ? "<i></i>" : "") + `<div class="${hl ? "hl" : ""}">${inl(a)}${b ? `<small>${inl(b)}</small>` : ""}</div>`; }).join("")}${back ? `<div class="back" style="border:0;background:none">${inl(back)}</div>` : ""}</div>`;
}
function cols(spec) {
  const groups = spec.split(" || ").map(g => { const i = g.indexOf(": "); return i < 0 ? [g, []] : [g.slice(0, i), g.slice(i + 2).split(" | ")]; });
  return `<div class="cols${groups.length >= 3 ? " c3" : ""}" style="--n:${groups.length}">${groups.map(([h, xs]) => `<section><h6>${inl(h)}</h6><ul>${xs.map(x => `<li>${inl(x)}</li>`).join("")}</ul></section>`).join("")}</div>`;
}
function quad(spec) {
  /* "Top-left label | top-right | bottom-left | bottom-right :: x-axis :: y-axis" */
  const [q, xa, ya] = spec.split(" :: "); const Q = q.split(" | ");
  const W = 340, H = 300, x0 = 46, y0 = 14, w = 280, h = 240;
  let s = `<rect class="dg-box" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="6"/><line class="dg-a" x1="${x0 + w / 2}" y1="${y0}" x2="${x0 + w / 2}" y2="${y0 + h}"/><line class="dg-a" x1="${x0}" y1="${y0 + h / 2}" x2="${x0 + w}" y2="${y0 + h / 2}"/>`;
  [[x0 + w / 4, y0 + h / 4], [x0 + 3 * w / 4, y0 + h / 4], [x0 + w / 4, y0 + 3 * h / 4], [x0 + 3 * w / 4, y0 + 3 * h / 4]].forEach(([x, y], k) => s += label(x, y, Q[k] || "", "dg-t", 16));
  s += label(x0 + w / 2, y0 + h + 22, xa || "", "dg-s", 40) + `<g transform="translate(18 ${y0 + h / 2}) rotate(-90)">${label(0, 0, ya || "", "dg-s", 40)}</g>`;
  return `<svg viewBox="0 0 ${W} ${H}">${s}</svg>`;
}
function burn(spec) {
  const S = {}; spec.split(" | ").forEach(g => { const i = g.indexOf(": "); S[g.slice(0, i)] = g.slice(i + 2).split(",").map(Number); });
  const sc = S.scope, dn = S.done, n = sc.length, W = 360, H = 250, x0 = 44, y0 = 16, w = 296, h = 180, mx = Math.max(...sc) * 1.1;
  const X = i => x0 + i * w / (n - 1), Y = v => y0 + h - v / mx * h;
  const line = (arr, cls) => `<polyline class="${cls}" points="${arr.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")}"/>`;
  let s = `<line class="dg-a" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + h}"/><line class="dg-a" x1="${x0}" y1="${y0 + h}" x2="${x0 + w}" y2="${y0 + h}"/>`;
  sc.forEach((_, i) => s += `<text class="dg-s" x="${X(i)}" y="${y0 + h + 14}">${i}</text>`);
  s += line(sc, "bu-scope") + line(dn, "bu-done") + dn.map((v, i) => `<circle class="bu-dot" cx="${X(i)}" cy="${Y(v)}" r="3.5"/>`).join("");
  s += `<text class="dg-s" x="${x0 + w / 2}" y="${H - 8}">Iterations</text><g transform="translate(14 ${y0 + h / 2}) rotate(-90)"><text class="dg-s" x="0" y="0">Story points</text></g>`;
  s += `<text class="dg-t bu-l1" x="${X(0) + 6}" y="${Y(sc[0]) - 10}" style="text-anchor:start">Total scope</text><text class="dg-t bu-l2" x="${X(Math.floor(n / 2)) + 8}" y="${Y(dn[Math.floor(n / 2)]) + 20}" style="text-anchor:start">Work done</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Burn-up chart">${s}</svg>`;
}
function growth() {
  const W = 360, H = 250, x0 = 40, y0 = 16, w = 300, h = 180;
  const P = [[0, 150], [55, 148], [70, 140], [150, 40], [165, 30], [235, 28], [250, 34], [300, 120]];
  let d = `M${x0} ${y0 + 150}`; d += ` C ${x0 + 45} ${y0 + 150}, ${x0 + 55} ${y0 + 150}, ${x0 + 70} ${y0 + 138}`; d += ` L ${x0 + 150} ${y0 + 42}`; d += ` C ${x0 + 165} ${y0 + 26}, ${x0 + 180} ${y0 + 26}, ${x0 + 200} ${y0 + 26}`; d += ` L ${x0 + 228} ${y0 + 26}`; d += ` C ${x0 + 245} ${y0 + 26}, ${x0 + 250} ${y0 + 30}, ${x0 + 262} ${y0 + 46}`; d += ` L ${x0 + 300} ${y0 + 112}`;
  let s = `<line class="dg-a" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + h}"/><line class="dg-a" x1="${x0}" y1="${y0 + h}" x2="${x0 + w}" y2="${y0 + h}"/>`;
  [[0, 66, "Lag"], [66, 160, "Log (exponential)"], [160, 248, "Stationary"], [248, 300, "Death"]].forEach(([a, b, l], k) => { if (k) s += `<line x1="${x0 + a}" y1="${y0}" x2="${x0 + a}" y2="${y0 + h}" class="gr-sep"/>`; s += label(x0 + (a + b) / 2, y0 + h - 12, l, "dg-s", 10); });
  s += `<path class="bu-done" d="${d}"/>`;
  s += `<text class="dg-s" x="${x0 + w / 2}" y="${H - 8}">Time</text><g transform="translate(14 ${y0 + h / 2}) rotate(-90)"><text class="dg-s" x="0" y="0">log (number of cells)</text></g>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bacterial growth curve: lag, log, stationary and death phases">${s}</svg>`;
}
function lineChart(spec) {
  /* "x: I,II,III | Name: 1,2,3 | Name2: ... :: y-axis label" */
  const [data, ya] = spec.split(" :: "); const S = []; let X = [];
  data.split(" | ").forEach(g => { const i = g.indexOf(": "), k = g.slice(0, i), v = g.slice(i + 2).split(","); if (k === "x") X = v; else S.push([k, v.map(Number)]); });
  const W = 360, H = 270, x0 = 40, y0 = 14, w = 300, h = 170, mx = Math.max(...S.flatMap(s => s[1])) * 1.08, n = X.length;
  const XP = i => x0 + (i + 0.5) * w / n, YP = v => y0 + h - v / mx * h, cls = ["ln1", "ln2", "ln3", "ln4", "ln5"];
  let s = `<line class="dg-a" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + h}"/><line class="dg-a" x1="${x0}" y1="${y0 + h}" x2="${x0 + w}" y2="${y0 + h}"/>`;
  X.forEach((l, i) => { if (i) s += `<line class="gr-sep" x1="${x0 + i * w / n}" y1="${y0}" x2="${x0 + i * w / n}" y2="${y0 + h}"/>`; s += `<text class="dg-s" x="${XP(i)}" y="${y0 + h + 14}">${esc(l)}</text>`; });
  S.forEach(([k, v], j) => { s += `<polyline class="${cls[j % 5]}" points="${v.map((y, i) => `${XP(i).toFixed(1)},${YP(y).toFixed(1)}`).join(" ")}"/>`; });
  s += `<g transform="translate(14 ${y0 + h / 2}) rotate(-90)"><text class="dg-s" x="0" y="0">${esc(ya || "")}</text></g>`;
  let lx = x0; const ly = y0 + h + 40;
  S.forEach(([k], j) => { s += `<line class="${cls[j % 5]}" x1="${lx}" y1="${ly}" x2="${lx + 18}" y2="${ly}"/><text class="dg-s" x="${lx + 22}" y="${ly}" style="text-anchor:start">${esc(k)}</text>`; lx += 30 + k.length * 6.5; });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(S.map(x => x[0]).join(", "))}">${s}</svg>`;
}
function stack(items) {
  return `<div class="stk">${items.map(t => { const [a, b] = t.split(" ~ "); return `<div>${inl(a)}${b ? `<small>${inl(b)}</small>` : ""}</div>`; }).join("")}</div>`;
}
function diagram(type, body) {
  if (type === "growth") return growth();
  if (type === "lines") return lineChart(body);
  if (type === "stack") return stack(body.split(" | "));
  if (type === "burn") return burn(body);
  if (type === "cycle" || type === "hub") body = body.replace(/ ~ /g, " / ");
  if (type === "cycle") { const [it, c] = body.split(" @ "); return cycle(it.split(" | "), c); }
  if (type === "hub") { const [c, it] = body.split(" :: "); return hub(c, it.split(" | ")); }
  if (type === "flow") { const [it, back] = body.split(" ^ "); return vflow(it.split(" | "), back); }
  if (type === "cols") return cols(body);
  if (type === "quad") return quad(body);
  return "";
}

/* ---------- section parser ---------- */
function parse(src) {
  const meta = {}, out = []; let list = null, para = [], box = null, table = null;
  const flushP = () => { if (para.length) { (box ? box.items : out).push(`<p>${inl(para.join(" "))}</p>`); para = []; } };
  const flushL = () => { if (list) { const html = `<${list.t}${list.start > 1 ? ` start="${list.start}"` : ""}>${list.items.map(x => `<li>${inl(x)}</li>`).join("")}</${list.t}>`; if (box && box.kind === "pc") box.cur.push(html); else out.push(html); list = null; } };
  const flushT = () => { if (table) { const [h, ...rows] = table; out.push(`<div class="tw"><table><thead><tr>${h.map(c => `<th>${inl(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`); table = null; } };
  const flushBox = () => { if (box && box.kind === "pc") { flushL(); out.push(`<div class="pc${box.sides.length === 1 ? " one" : ""}">${box.sides.map(s => `<div class="${s.cls}"><h5>${s.h}</h5>${s.html.join("")}</div>`).join("")}</div>`); } box = null; };
  const all = () => { flushP(); flushL(); flushT(); };
  src.replace(/\r/g, "").split("\n").forEach(raw => {
    const l = raw.trim();
    if (!l) { all(); if (box && box.kind === "pc" && box.endOnBlank) flushBox(); return; }
    let m;
    if ((m = l.match(/^@(\w+)\s+(.*)$/))) { meta[m[1]] = m[2]; return; }
    if (l.startsWith("## ")) { all(); flushBox(); out.push(`<h4>${inl(l.slice(3))}</h4>`); return; }
    if ((m = l.match(/^!(adv|lim|pro|con)\s*(.*)$/))) {
      all();
      const cls = (m[1] === "adv" || m[1] === "pro") ? "pro" : "con", h = m[2] || (cls === "pro" ? "Advantages" : "Limitations");
      if (!box || box.kind !== "pc") box = { kind: "pc", sides: [], endOnBlank: false };
      const side = { cls, h: inl(h), html: [] }; box.sides.push(side); box.cur = side.html;
      if (box.sides.length === 2) box.endOnBlank = true;
      return;
    }
    if (l === "!end") { all(); flushBox(); return; }
    if ((m = l.match(/^!q\s+(.*?)\s+::\s+(.*)$/))) { all(); flushBox(); (meta._qs = meta._qs || []).push([m[1], m[2]]); return; }
    if ((m = l.match(/^!(note|tip|mem|ex|write)\s+(.*)$/))) {
      all(); flushBox();
      const H = { note: "Doubt point", tip: "Exam tip", mem: "Remember", ex: "Example", write: "How to write it in the exam" }[m[1]];
      let t = m[2], h = H; const mm = t.match(/^\[(.+?)\]\s*(.*)$/); if (mm) { h = mm[1]; t = mm[2]; }
      out.push(`<div class="co ${m[1]}"><b>${esc(h)}</b>${inl(t)}</div>`); return;
    }
    if ((m = l.match(/^!dia\s+(\w+):\s*(.*?)(?:\s+::cap\s+(.*))?$/))) {
      all(); flushBox();
      out.push(`<figure class="fig">${diagram(m[1], m[2])}${m[3] ? `<figcaption>${inl(m[3])}</figcaption>` : ""}</figure>`); return;
    }
    if ((m = l.match(/^!viz\s+([\w-]+)\s*(?:::\s*(.*))?$/))) {
      all(); flushBox();
      if (typeof VIZ !== "undefined" && VIZ[m[1]]) out.push(`<details class="iv" data-viz="${m[1]}"><summary><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>${inl(m[2] || "Interactive version")}</summary><div class="ivbody"></div></details>`);
      return;
    }
    if (l.startsWith("|")) { flushP(); flushL(); table = table || []; table.push(l.replace(/^\||\|$/g, "").split("|").map(c => c.trim())); return; }
    if ((m = l.match(/^(-|\d+\.)\s+(.*)$/))) {
      flushP(); flushT();
      const t = m[1] === "-" ? "ul" : "ol";
      if (!list || list.t !== t) { flushL(); list = { t, items: [], start: t === "ol" ? parseInt(m[1], 10) : 1 }; }
      list.items.push(m[2]); return;
    }
    flushL(); flushT(); para.push(l);
  });
  all(); flushBox();
  if (meta._qs) out.push(`<div class="chk"><h4>Check yourself</h4>${meta._qs.map(([q, a]) => `<details><summary>${inl(q)}</summary><p>${inl(a)}</p></details>`).join("")}</div>`);
  return { meta, html: out.join("") };
}

/* ---------- render ---------- */
const parsed = SRC.map(parse).filter(p => p.meta.id);
const byUnit = u => parsed.filter(p => +p.meta.unit === u);
const ICK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const root = document.getElementById("guide");
let num = {};
const numOf = p => `${p.meta.unit}.${byUnit(+p.meta.unit).indexOf(p) + 1}`;
function nextLink(p) {
  const i = parsed.indexOf(p), n = parsed[i + 1];
  if (!n) return `<a class="nx" href="#top">Back to the top</a>`;
  const newUnit = n.meta.unit !== p.meta.unit;
  return `<a class="nx" href="#g-${n.meta.id}"><small>${newUnit ? `Next: Unit ${n.meta.unit}` : "Next"}</small><span>${numOf(n)} ${inl(n.meta.title)}</span></a>`;
}
function card(p) {
  const m = p.meta, id = "g-" + m.id;
  num[m.unit] = (num[m.unit] || 0) + 1;
  return `<article class="ans${learned[m.id] ? " learned" : ""}" id="${id}" data-id="${m.id}">
    <header class="ans-h"><div class="ans-syl"><span class="ans-n">${m.unit}.${num[m.unit]}</span> Syllabus: ${inl(m.syl || "")}</div>
    <h3>${inl(m.title)}</h3>${m.q ? `<div class="ans-q"><b>Typical question:</b> ${inl(m.q)}</div>` : ""}
    ${m.ff ? `<div class="ans-ff">${m.ff.split(";").map(x => { const [a, b] = x.split("="); return `<b>${esc(a.trim())}</b> ${esc((b || "").trim())}`; }).join(" · ")}</div>` : ""}</header>
    ${m.one ? `<div class="ans-one"><b>In one line</b>${inl(m.one)}</div>` : ""}
    <div class="ans-b">${p.html}</div>
    <footer class="ans-f"><button class="learn" type="button" data-learn="${m.id}">${ICK}<span>${learned[m.id] ? "Learned" : "Mark as learned"}</span></button>${nextLink(p)}</footer>
  </article>`;
}
root.innerHTML = `
  <div class="gd-top"><div class="gd-bar"><a class="gd-back" href="${CFG.back ? CFG.back[0] : "index.html"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>${CFG.back ? CFG.back[1] : "Exam Tides"}</a></div>
  <nav class="gd-units">${UNITS.map(([u]) => `<a href="#u${u}" data-u="${u}">Unit ${u} <em data-ccount="${u}"></em></a>`).join("")}${(CFG.chips || []).map(([h, l]) => `<a href="${h}">${l}</a>`).join("")}</nav></div>
  <header class="gd-hero" id="top"><h1>${CFG.title || "Every answer"}</h1>
    <p>${(CFG.intro || "").replace("{n}", parsed.length)}</p>
    <ol class="gd-how">${(CFG.how || ["Read the <b>In one line</b> box.", "Read the answer and copy the diagram once.", "Close it and write the outline from memory. Then tap <b>Mark as learned</b>."]).map(x => `<li>${x}</li>`).join("")}</ol>
    <a class="gd-cont" id="cont" href="#"></a>
    ${CFG.book ? `<p class="gd-book">${CFG.book}</p>` : ""}
    <div class="gd-key"><span><i style="background:var(--tide-soft)"></i>In one line</span><span><i style="background:var(--amber-soft)"></i>Doubt point</span><span><i style="background:var(--good-soft)"></i>Advantages</span><span><i style="background:var(--surface-2)"></i>Exam tip</span><span><i style="border:1.5px dashed var(--line-strong)"></i>How to write it</span></div>
  </header>
  ${UNITS.map(([u, name, sub]) => { const list = byUnit(u); return `
  <section class="gd-unit" id="u${u}"><small>Unit ${u} · <span data-ucount="${u}"></span></small><h2>${name}</h2><p>${sub}</p></section>
  ${list.length ? `<ol class="gd-toc">${list.map((p, k) => `<li data-id="${p.meta.id}" class="${learned[p.meta.id] ? "learned" : ""}"><a href="#g-${p.meta.id}"><span>${u}.${k + 1}</span><span>${inl(p.meta.title)}</span><span class="ok"></span></a></li>`).join("")}</ol>${list.map(card).join("")}` : `<div class="gd-wait">${CFG.waitText || "This unit's answers are being added and will appear here shortly."}</div>`}`; }).join("")}`;

function paintProgress() {
  UNITS.forEach(([u]) => { const l = byUnit(u), d = l.filter(p => learned[p.meta.id]).length;
    const a = root.querySelector(`[data-ucount="${u}"]`); if (a) a.textContent = `${d} of ${l.length} learned`;
    const c = root.querySelector(`[data-ccount="${u}"]`); if (c) c.textContent = `${d}/${l.length}`; });
  const first = parsed.find(p => !learned[p.meta.id]), cont = document.getElementById("cont");
  if (first) { cont.href = `#g-${first.meta.id}`; cont.innerHTML = `<small>${Object.keys(learned).length ? "Continue with" : "Start with"}</small><span>${numOf(first)} ${inl(first.meta.title)}</span>`; }
  else { cont.href = "#u1"; cont.innerHTML = `<small>All ${parsed.length} learned</small><span>Revise from Unit 1</span>`; }
}
paintProgress();
root.addEventListener("click", e => {
  const b = e.target.closest("[data-learn]"); if (!b) return;
  const id = b.dataset.learn; if (learned[id]) delete learned[id]; else learned[id] = 1; save();
  const a = root.querySelector(`.ans[data-id="${id}"]`); a.classList.toggle("learned", !!learned[id]); b.querySelector("span").textContent = learned[id] ? "Learned" : "Mark as learned";
  const li = root.querySelector(`.gd-toc li[data-id="${id}"]`); if (li) li.classList.toggle("learned", !!learned[id]);
  paintProgress();
});
root.querySelectorAll("details.iv").forEach(d => d.addEventListener("toggle", () => { const body = d.querySelector(".ivbody"); if (d.open && !body.dataset.built) { body.dataset.built = 1; try { VIZ[d.dataset.viz].build(body); } catch (err) { body.textContent = "This diagram could not load."; } } }));

/* highlight the unit chip in view */
const chips = [...root.querySelectorAll(".gd-units a[data-u]")];
let curU = null;
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const u = en.target.dataset.unit; if (u === curU) return; curU = u; chips.forEach(c => { const on = c.dataset.u === u; c.classList.toggle("on", on); if (on) { const nav = c.parentNode; nav.scrollTo({ left: c.offsetLeft - 16, behavior: "smooth" }); } }); } }), { rootMargin: "-130px 0px -60% 0px" });
root.querySelectorAll(".ans").forEach(a => { a.dataset.unit = a.id ? (parsed.find(p => "g-" + p.meta.id === a.id) || { meta: {} }).meta.unit : ""; io.observe(a); });
root.querySelectorAll(".gd-unit").forEach(s => { s.dataset.unit = s.id.slice(1); io.observe(s); });
if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) requestAnimationFrame(() => t.scrollIntoView()); }
})();
