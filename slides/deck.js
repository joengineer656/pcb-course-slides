// Course deck: draws the board pictures and diagrams, builds the tags, then starts reveal.js.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// Parts of the real course board, in mm: ref, x, y, width, height, how tall
const PARTS = [["R1", 10, 39.6, 1.6, .8, .5], ["R2", 20, 39.6, 1.6, .8, .5], ["R3", 3.5, 35.6, 1.6, .8, .5], ["R5", 3.5, 39.4, 1.6, .8, .5], ["R4", 26.4, 39.4, 1.6, .8, .5],
  ["R7", 26.4, 37.5, 1.6, .8, .5], ["R6", 26.8, 7.8, 1.6, .8, .5], ["C6", 3.5, 37.5, 1.6, .8, .8], ["C3", 3.2, 11.95, 1.6, .8, .8], ["C5", 3.2, 7.6, 1.6, .8, .8],
  ["C7", 20, 22.6, 1.6, .8, .8], ["C1", 9.2, 35.5, 2, 1.25, 1.2], ["C2", 8.2, 22.4, 2, 1.25, 1.2], ["C4", 3.2, 10, 2, 1.25, 1.2], ["D1", 26.4, 35.6, 1.6, .8, .7],
  ["D2", 20.5, 33.2, 3.7, 1.7, 1.1], ["U2", 15, 37.2, 2.9, 2.6, 1.3], ["D3", 20, 27, 5, 5, 1.6], ["U3", 9.4, 27.9, 7, 6.5, 1.7], ["SW1", 4.9, 46.2, 5.2, 5.2, 1.6],
  ["SW2", 25.1, 46.2, 5.2, 5.2, 1.6], ["J1", 15, 46.2, 9, 7.6, 3.2], ["U1", 15, 10, 18, 20, 3.1], ["J2", 2.3, 23.4, 2.6, 20.3, 2.5], ["J3", 27.7, 23.4, 2.6, 20.3, 2.5]];
const byRef = Object.fromEntries(PARTS.map(p => [p[0], p])), ORDER = [...PARTS].sort((a, b) => a[1] + a[2] - b[1] - b[2]);
const CAT = { usb: "J1 U2 R1 R2", power: "U3 C1 C2", mcu: "U1 C3 C4 C5", boot: "SW1 SW2 R3 R4 R5 R6 C6", gpio: "D1 R7 D2 D3 C7 J2 J3" };
const catOf = Object.fromEntries(Object.entries(CAT).flatMap(([c, refs]) => refs.split(" ").map(r => [r, c])));

// Isometric projection: x across the board, y down it, z up, all in mm
const iso = (s, ox, oy) => (x, y, z) => [(x - y) * .866 * s + ox, (x + y) * .5 * s - z * s + oy];
const pts = (P, list) => list.map(q => P(...q).map(v => v.toFixed(1)).join(",")).join(" ");
const box = (P, x0, y0, x1, y1, z0, z1) => `<polygon class="side" points="${pts(P, [[x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]])}"/>`
  + `<polygon class="side s2" points="${pts(P, [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]])}"/><polygon class="top" points="${pts(P, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]])}"/>`;
function part(P, p) {
  const [ref, x, y, w, h, z] = p, t = 1.6 + z;
  let s = box(P, x - w / 2, y - h / 2, x + w / 2, y + h / 2, 1.6, t);
  if (ref === "U1") s += `<polygon class="can" points="${pts(P, [[7, 5, t], [23, 5, t], [23, 19, t], [7, 19, t]])}"/>`
    + `<polyline class="ant" points="${pts(P, [[8, 3.6, t], [11, 3.6, t], [11, 1.2, t], [14, 1.2, t], [14, 3.6, t], [17, 3.6, t], [17, 1.2, t], [20, 1.2, t], [20, 3.6, t], [22, 3.6, t]])}"/>`;
  return s;
}
// cls(p) gives the class (and style) of each part's group; null leaves the part out
const board = (P, cls = () => "", top = "") => `<g class="board">${box(P, 0, 0, 30, 50, 0, 1.6)}</g>` + ORDER.map(p => { const c = cls(p); return c === null ? "" : `<g ${c}>${part(P, p)}</g>`; }).join("") + top;
const tag = (side, c, ref, name, fn, d, style = "") => `<div class="at tg ${side}" style="--c:var(--${c});--d:${d}s;${style}"><span class="ref">${ref}</span><span class="name">${name}</span><span class="fn">${fn}</span></div>`;
const legend = list => list.map(([t, k]) => `<span style="--c:var(--${k})">${t}</span>`).join("");

// <svg class="iso" data-hl="usb U1 all"> : a whole board with chosen parts in their job colour
function isoBoard(svg) {
  const words = (svg.dataset.hl || "").split(/\s+/).filter(Boolean), all = words.includes("all"), drop = "drop" in svg.dataset;
  const lit = new Set(words.flatMap(w => CAT[w] ? CAT[w].split(" ") : [w]));
  const P = iso(10, 445, 60); let k = 0;
  const keep = "keep" in svg.dataset ? `<polygon class="keep" points="${pts(P, [[6, 0, 4.7], [24, 0, 4.7], [24, 4.6, 4.7], [6, 4.6, 4.7]])}"/>` : "";
  svg.setAttribute("viewBox", "0 30 720 440");
  svg.innerHTML = board(P, p => {
    const on = all || lit.has(p[0]), c = `--c:var(--${catOf[p[0]]})`;
    if (on) return `class="hl${drop ? " new" : ""}" style="${c};--d:${(.4 + k++ * .05).toFixed(2)}s"`;
    return words.length ? `class="old"` : "";
  }, keep);
}

const build = {
  title(root) {
    const P = iso(13, 1460, 330); let n = 0;
    $("svg", root).innerHTML = board(P, p => `class="hl new" style="--c:var(--${catOf[p[0]]});--d:${(.5 + n++ * .05).toFixed(2)}s"`);
  },
  job(root) {
    const P = iso(12.5, 1040, 300), svg = $("svg", root);
    svg.innerHTML = board(P);
    // Tags sit around the board's outline, placed by hand so no leader crosses another
    const LABELS = [["J2", "gpio", "Header", "sensors, motors", "l", 770, 380], ["U3", "power", "AMS1117", "5 V to 3.3 V", "l", 650, 470], ["SW1", "boot", "RESET", "restarts the chip", "l", 540, 580],
      ["J1", "usb", "USB-C", "power and code in", "l", 640, 690], ["U2", "usb", "USBLC6", "stops static", "l", 760, 790],
      ["U1", "mcu", "ESP32-C3", "runs your code", "r", 1430, 360], ["D3", "gpio", "WS2812B", "RGB LED", "r", 1440, 520], ["D1", "gpio", "Red LED", "status light", "r", 1240, 650], ["SW2", "boot", "BOOT", "upload mode", "r", 1100, 790]];
    let lead = "", html = "";
    LABELS.forEach(([ref, c, name, fn, side, ex, ty], k) => {
      const p = byRef[ref], [ax, ay] = P(p[1], p[2], 1.6 + p[5]), d = (.6 + k * .14).toFixed(2), bend = side === "l" ? ex + 30 : ex - 30;
      lead += `<circle class="dot" style="--d:${d}s" cx="${ax}" cy="${ay}" r="7"/><path class="leader drawn" pathLength="1" style="--d:${d}s" d="M${ax} ${ay}L${bend} ${ty}H${ex}"/>`;
      html += tag(side, c, ref, name, fn, d, `top:${ty - 24}px;${side === "l" ? `right:${1920 - ex}px` : `left:${ex}px`}`);
    });
    svg.insertAdjacentHTML("beforeend", lead); $(".labels", root).innerHTML = html;
    $(".legend", root).innerHTML = legend([["Power", "power"], ["USB", "usb"], ["Brain", "mcu"], ["Boot and reset", "boot"], ["LEDs and pins", "gpio"]]);
  },
  // Pin numbers and names from KiCad's ESP32-C3-WROOM-02 symbol and footprint
  pins(root) {
    const LEFT = [[1, "3V3", "power", "3.3 V in"], [2, "EN", "boot", "RESET button"], [3, "IO4", "gpio", "header J2"], [4, "IO5", "gpio", "header J2"], [5, "IO6", "gpio", "header J2"],
      [6, "IO7", "gpio", "red LED"], [7, "IO8", "boot", "keep high at start"], [8, "IO9", "boot", "BOOT button"], [9, "GND", "ground", "ground"]];
    const RIGHT = [[18, "IO0", "gpio", "header J3"], [17, "IO1", "gpio", "header J3"], [16, "IO2", "boot", "keep high at start"], [15, "IO3", "gpio", "header J3"],
      [14, "IO19", "usb", "USB D+"], [13, "IO18", "usb", "USB D−"], [12, "IO21", "uart", "TX"], [11, "IO20", "uart", "RX"], [10, "IO10", "gpio", "RGB LED"]];
    const Y = i => 440 + i * 58, L = 800, R = 1120;
    $(".labels", root).innerHTML = LEFT.map(([n, a, c, f], i) => tag("l", c, n, a, f, .5 + i * .09, `top:${Y(i) - 24}px;right:${1920 - L + 64}px`)).join("")
      + RIGHT.map(([n, a, c, f], i) => tag("r", c, n, a, f, .55 + i * .09, `top:${Y(i) - 24}px;left:${R + 64}px`)).join("");
    const leads = [...LEFT, ...RIGHT].map((_, i) => { const r = i >= 9, y = Y(i % 9); return `<path class="leader drawn" pathLength="1" style="--d:${.5 + (i % 9) * .09 + r * .05}s" d="M${r ? R : L} ${y}H${r ? R + 64 : L - 64}"/>`; }).join("");
    const pads = [...LEFT, ...RIGHT].map((_, i) => `<rect x="${i < 9 ? L - 14 : R - 14}" y="${Y(i % 9) - 14}" width="28" height="28" rx="4" fill="#d9a441"/>`).join("");
    $("svg", root).innerHTML = `<rect class="chipbody" x="${L}" y="190" width="${R - L}" height="740" rx="12"/><path d="M${L + 40} 340V230H${L + 90}V300H${L + 140}V230H${L + 190}V300H${L + 240}V230H${L + 280}" fill="none" stroke="#d9a441" stroke-width="12"/>`
      + `<rect x="${L + 24}" y="390" width="${R - L - 48}" height="510" rx="8" fill="#c9cdd2"/><text x="960" y="680" text-anchor="middle" font-family="Barlow" font-weight="600" font-size="44" fill="#3a3e45">ESP32-C3</text>`
      + `<text x="960" y="730" text-anchor="middle" font-family="Barlow" font-weight="600" font-size="30" fill="#5a5f68">WROOM-02</text>${pads}${leads}`;
    $(".legend", root).innerHTML = legend([["Power", "power"], ["Ground", "ground"], ["Boot and reset", "boot"], ["USB", "usb"], ["UART", "uart"], ["GPIO", "gpio"]]);
  },
  steps(root) {
    const STEPS = [["J1 SW1 SW2 J2 J3", "usb", "Fixed", "The case decides where the connector, buttons and headers go."], ["U1", "mcu", "Module", "Antenna at the board edge."],
      ["U3 C1 C2", "power", "Power", "The regulator and its two capacitors."], ["C3 C4 C5 C7", "power", "Decoupling", "Right next to the pins they feed."], ["R1 R2 R3 R4 R5 R6 R7 C6 D1 D2 U2 D3", "gpio", "The rest", "Everything else fills the gaps."]];
    const P = iso(4.6, 212, 112);
    $(".steps", root).innerHTML = STEPS.map(([refs, c, name, text], i) => {
      const now = refs.split(" "), before = STEPS.slice(0, i).flatMap(q => q[0].split(" ")), d = .5 + i * .75, [bx, by] = P(byRef[now[0]][1], byRef[now[0]][2], 1.6);
      const ticks = `<g class="tick" style="--d:${d + .5}s">${[[-1, -.2], [1, -.2], [0, -1]].map(([a, b]) => `<line x1="${bx + a * 34}" y1="${by + b * 26 - 10}" x2="${bx + a * 52}" y2="${by + b * 40 - 10}"/>`).join("")}</g>`;
      return `<div class="step"><div class="n">${i + 1}</div><svg class="iso" viewBox="0 0 345 330" aria-hidden="true">${board(P, p => before.includes(p[0]) ? `class="old"` : now.includes(p[0]) ? `class="new" style="--d:${d}s"` : null)}${ticks}</svg>`
        + `<i class="tg" data-c="${c}">${name}</i><p>${text}</p></div>`;
    }).join("");
  },
  // Block diagram: what connects to what, one colour per job
  block(root) {
    const B = [["usb", 0, 250, 250, 170, "USB-C", "J1"], ["usb", 360, 90, 250, 130, "ESD", "U2 · USBLC6"], ["power", 360, 450, 250, 130, "Regulator", "U3 · AMS1117"],
      ["mcu", 760, 170, 340, 330, "ESP32-C3", "U1 · module"], ["power", 760, 560, 240, 110, "Diode", "D2"],
      ["boot", 1260, 150, 400, 100, "RESET + BOOT", "SW1 SW2"], ["gpio", 1260, 280, 400, 100, "Red LED", "D1 on IO7"], ["gpio", 1260, 410, 400, 100, "Two headers", "J2 J3"], ["gpio", 1260, 550, 400, 120, "RGB LED", "D3 on IO10"]];
    const W = [["M250 300H300V155H360", "D+ D−", 262, 140], ["M610 155H700V260H760", "USB", 618, 140], ["M250 370H300V515H360", "VBUS 5 V", 120, 470], ["M610 515H700V420H760", "3.3 V", 618, 500],
      ["M300 515V615H760", "", 0, 0], ["M1000 630H1260", "VLED 4.3 V", 1020, 615], ["M1100 200H1260", "EN · IO9", 1112, 185], ["M1100 330H1260", "IO7", 1112, 315], ["M1100 460H1260", "IO0–IO6", 1112, 445], ["M1060 500V580H1260", "IO10", 1112, 565]];
    $("svg", root).innerHTML = W.map(([d, t, x, y], i) => `<path class="wire leader drawn" pathLength="1" style="--d:${.9 + i * .08}s" d="${d}"/>` + (t ? `<text class="sm" x="${x}" y="${y}">${t}</text>` : "")).join("")
      + B.map(([c, x, y, w, h, t, s], i) => `<g class="new" style="--d:${.2 + i * .07}s"><rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="16" style="stroke:var(--${c})"/><rect x="${x}" y="${y}" width="14" height="${h}" rx="7" style="fill:var(--${c})"/>`
        + `<text x="${x + 36}" y="${y + h / 2 - 4}">${t}</text><text class="sm" x="${x + 36}" y="${y + h / 2 + 32}">${s}</text></g>`).join("");
  },
  // Illustration of the 3.3 V rail during Wi-Fi bursts, with and without decoupling
  rail(root) {
    const X = t => 90 + t * 7, Y = v => 380 - (v - 2.6) * 380, bursts = [12, 38, 64, 86];
    const line = dip => "M" + Array.from({ length: 101 }, (_, t) => { const b = bursts.some(s => t >= s && t < s + 6); return `${X(t)} ${Y(3.3 - (b ? dip : 0)).toFixed(1)}`; }).join("L");
    $("svg", root).innerHTML = `<path class="grid" d="M90 ${Y(3.3)}H800M90 ${Y(3)}H800" stroke-dasharray="6 8"/><text class="sm" x="0" y="${Y(3.3) + 8}">3.3 V</text><text class="sm" x="0" y="${Y(3) + 8}">3.0 V</text>`
      + `<path class="plot" pathLength="1" stroke-dasharray="1" d="${line(.45)}" fill="none" stroke="var(--power)" stroke-width="5"/><path class="plot" pathLength="1" stroke-dasharray="1" d="${line(.06)}" fill="none" stroke="var(--gpio)" stroke-width="5"/>`
      + `<text x="560" y="${Y(2.8)}" style="fill:var(--power)">no capacitor</text><text x="560" y="${Y(3.38)}" style="fill:var(--gpio)">with capacitors</text>`;
  },
  // EN pin voltage after power-up: 10 kΩ and 1 µF, τ = 10 ms. The chip leaves reset at VIH = 0.75 × 3.3 V.
  rc(root) {
    const X = t => 90 + t * 14, Y = v => 400 - v * 100, t0 = -10 * Math.log(.25);
    const d = "M" + Array.from({ length: 51 }, (_, t) => `${X(t)} ${Y(3.3 * (1 - Math.exp(-t / 10))).toFixed(1)}`).join("L");
    $("svg", root).innerHTML = `<path class="grid" d="M90 400H800M90 ${Y(3.3)}H800M90 ${Y(2.475)}H800" stroke-dasharray="6 8"/><text class="sm" x="0" y="${Y(3.3) + 8}">3.3 V</text><text class="sm" x="0" y="${Y(2.475) + 8}">2.5 V</text><text class="sm" x="0" y="408">0 V</text>`
      + `<path class="plot" pathLength="1" stroke-dasharray="1" d="${d}" fill="none" stroke="var(--boot)" stroke-width="5"/><path class="grid" d="M${X(t0)} 400V${Y(2.475)}"/>`
      + `<text class="sm" x="${X(t0) + 14}" y="380">${t0.toFixed(0)} ms: chip starts</text><text class="sm" x="${X(10) - 30}" y="440">10 ms</text><text class="sm" x="${X(50) - 60}" y="440">50 ms</text><text class="sm" x="${X(0)}" y="440">0</text>`;
  },
  // The 24 contacts of a USB-C receptacle, seen from the front. The 16-pin USB 2.0 part has no high-speed pairs.
  usbc(root) {
    const A = ["GND", "TX1+", "TX1−", "VBUS", "CC1", "D+", "D−", "SBU1", "VBUS", "RX2−", "RX2+", "GND"], B = ["GND", "RX1+", "RX1−", "VBUS", "SBU2", "D−", "D+", "CC2", "VBUS", "TX2−", "TX2+", "GND"];
    const col = n => n === "GND" ? "ground" : n === "VBUS" ? "power" : /^D/.test(n) ? "usb" : /^CC/.test(n) ? "mcu" : /^SBU/.test(n) ? "soft" : null;
    const pin = (n, i, y, lab) => {
      const c = col(n), x = 140 + i * 118, fill = c ? `var(--${c})` : "none";
      return `<rect x="${x}" y="${y}" width="78" height="118" rx="8" style="fill:${fill};stroke:${c ? fill : "var(--soft)"}" stroke-width="3" ${c ? "" : 'stroke-dasharray="8 7"'}/>`
        + `<text class="sm" x="${x + 39}" y="${lab}" text-anchor="middle" ${c ? "" : 'style="opacity:.6"'}>${n}</text>`;
    };
    $("svg", root).innerHTML = `<rect x="20" y="20" width="1620" height="510" rx="255" fill="var(--deep)" stroke="var(--ink)" stroke-width="4"/><rect x="120" y="236" width="1420" height="78" rx="20" fill="var(--btop)" stroke="var(--ink)" stroke-width="3"/>`
      + A.map((n, i) => pin(n, i, 112, 96)).join("") + B.map((n, i) => pin(n, i, 330, 490)).join("")
      + `<text class="sm" x="-70" y="180">A1</text><text class="sm" x="1670" y="180">A12</text><text class="sm" x="-70" y="400">B12</text><text class="sm" x="1670" y="400">B1</text>`;
  },
  // WS2812B data input: it needs VIH = 0.7 × VDD; the ESP32-C3 gives 3.3 V
  levels(root) {
    const X = v => 200 + v * 150, ok = vih => vih <= 3.3;
    const row = (y, vdd) => { const vih = .7 * vdd, c = ok(vih) ? "gpio" : "power";
      return `<text x="0" y="${y + 34}">VDD ${vdd.toFixed(1)} V</text><rect x="${X(0)}" y="${y}" width="${X(vih) - X(0)}" height="50" rx="10" fill="var(--deep)" stroke="var(--${c})" stroke-width="3"/>`
        + `<text class="sm" x="${X(0)}" y="${y - 14}">reads high from ${vih.toFixed(2).replace(/0$/, "")} V</text><path d="M${X(3.3)} ${y - 14}v78" stroke="var(--${c})" stroke-width="8"/>`
        + `<text x="${X(3.3)}" y="${y + 104}" text-anchor="middle" style="fill:var(--${c})">${ok(vih) ? "3.3 V is enough" : "3.3 V is not enough"}</text>`; };
    $("svg", root).innerHTML = row(40, 5) + row(250, 4.3)
      + [0, 1, 2, 3, 4, 5].map(v => `<text class="sm" x="${X(v)}" y="440" text-anchor="middle">${v} V</text><path class="grid" d="M${X(v)} 400v-14"/>`).join("") + `<path class="grid" d="M${X(0)} 400H${X(5)}"/>`;
  },
};

$$("svg.iso[data-hl]").forEach(isoBoard);
$$("[data-build]").forEach(s => build[s.dataset.build](s));
// Tags: <i class="tg" data-c="usb">ref|name|job</i>; one part is a name, two are name and job. After the builders, which make tags too.
$$(".tg[data-c]").forEach(el => {
  const p = el.textContent.split("|"), cls = p.length === 3 ? ["ref", "name", "fn"] : p.length === 2 ? ["name", "fn"] : ["name"];
  el.style.setProperty("--c", `var(--${el.dataset.c})`);
  el.innerHTML = p.map((t, i) => `<span class="${cls[i]}">${t.trim()}</span>`).join("");
});
$$(".body > *, ul.pts > li, ol.num > li, .agenda > div").forEach(el => el.style.setProperty("--i", [...el.parentNode.children].indexOf(el)));

// Footer on every slide: day, chapter, page. Chapter openers carry data-ch and data-c.
const slides = $$(".reveal .slides > section");
let day = 1, ch = "", chc = "mcu";
slides.forEach((s, i) => {
  if (s.dataset.day) day = s.dataset.day;
  if (s.dataset.ch) { ch = s.dataset.ch; chc = s.dataset.c || "mcu"; s.style.setProperty("--c", `var(--${chc})`); }
  if (s.classList.contains("bare")) return;
  s.insertAdjacentHTML("beforeend", `<footer style="--c:var(--${chc})"><span>DAY ${day} · <b>${ch}</b></span><span>${String(i + 1).padStart(2, "0")} / ${slides.length}</span></footer>`);
});

// Break timer
$$(".timer").forEach(box => {
  const out = $(".clock", box), btn = $("button", box), full = box.dataset.min * 60000;
  let left = full, end = 0, id = 0;
  const show = () => { const s = Math.ceil(left / 1000); out.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; box.classList.toggle("done", left === 0); };
  const stop = label => { clearInterval(id); id = 0; btn.textContent = label; };
  btn.onclick = () => {
    if (id) { left = Math.max(0, end - Date.now()); show(); return stop("Continue"); }
    if (left === 0) { left = full; show(); return stop("Start timer"); }
    end = Date.now() + left; btn.textContent = "Pause";
    id = setInterval(() => { left = Math.max(0, end - Date.now()); show(); if (!left) stop("Reset timer"); }, 200);
  };
});

// Arabic speaker notes read right to left in the speaker view (S)
$$("aside.notes").forEach(a => a.innerHTML = `<div dir="rtl" lang="ar" style="text-align:right;line-height:1.8">${a.innerHTML}</div>`);

Reveal.initialize({
  width: 1920, height: 1080, margin: 0, center: false, controls: false, progress: false, hash: true,
  transition: "none", plugins: [RevealNotes], pdfSeparateFragments: false, pdfMaxPagesPerSlide: 1,
});
