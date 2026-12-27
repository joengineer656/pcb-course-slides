// Turns the short markup in deck2.html into finished slides. Runs before ../deck.js, which adds the drawings, tags, footer, timer and reveal.js.
//   <figure data-photo="market">caption</figure>    photo from photos/, credit added from credits.js
//   <figure data-img="img/x.webp">caption</figure>  any other picture
//   <figure data-part="C4 C5">caption</figure>      close-up of those parts, cut from the real board picture
//   Everything in .side, and every .end note, waits for a click. Add class "now" to show it at once.
(() => {
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  // Centre and size in mm on the 30 x 50 mm board, same numbers as deck.js
  const AT = { U1: [15, 10, 18, 20], U2: [15, 37.2, 2.9, 2.6], U3: [9.4, 27.9, 7, 6.5], J1: [15, 46.2, 9, 7.6], J2: [2.3, 23.4, 2.6, 20.3], J3: [27.7, 23.4, 2.6, 20.3], D1: [26.4, 35.6, 1.6, .8], D3: [20, 27, 5, 5], R7: [26.4, 37.5, 1.6, .8],
    C4: [3.2, 10, 2, 1.25], C5: [3.2, 7.6, 1.6, .8], C1: [9.2, 35.5, 2, 1.25], C2: [8.2, 22.4, 2, 1.25], R1: [10, 39.6, 1.6, .8], R2: [20, 39.6, 1.6, .8], SW1: [4.9, 46.2, 5.2, 5.2], SW2: [25.1, 46.2, 5.2, 5.2], R3: [3.5, 35.6, 1.6, .8], C6: [3.5, 37.5, 1.6, .8], D2: [20.5, 33.2, 3.7, 1.7] };

  let ch = {}, day = 1;
  all(".slides > section").forEach(s => {
    if (s.dataset.day) day = +s.dataset.day;
    if (s.dataset.ch) ch = { name: s.dataset.ch, c: s.dataset.c, n: s.dataset.n };
    const c = s.dataset.bg || ch.c;
    s.style.setProperty("--c", `var(--${c})`);
    s.classList.add(c, { usb: "dash", power: "dash", uart: "dash", mcu: "grid" }[c] || "dots");
    if (s.classList.contains("open")) s.insertAdjacentHTML("afterbegin", `<div class="num">${ch.n}</div>`);
    else if (ch.n && !s.classList.contains("bare")) s.insertAdjacentHTML("afterbegin", `<p class="k"><b>${ch.n}</b>${s.classList.contains("live") ? `<span class="pill">Live in KiCad</span>` : ""}${s.dataset.k || ch.name}</p>`);
  });

  all("figure[data-photo], figure[data-img], figure[data-part]").forEach(f => {
    const text = f.innerHTML, p = f.dataset.photo, cr = p && CREDITS[p];
    if (f.dataset.part) {
      const b = f.dataset.part.split(" ").map(r => AT[r]), x0 = Math.min(...b.map(q => q[0] - q[2] / 2)), x1 = Math.max(...b.map(q => q[0] + q[2] / 2)), y0 = Math.min(...b.map(q => q[1] - q[3] / 2)), y1 = Math.max(...b.map(q => q[1] + q[3] / 2));
      const [W, H] = (f.dataset.box || "476x300").split("x").map(Number), pad = +(f.dataset.pad || 1.2), s = Math.max(W / 30, H / 50, Math.min(W / (x1 - x0 + 2 * pad), H / (y1 - y0 + 2 * pad)));
      const at = (c, size, max) => Math.min(0, Math.max(size - max * s, size / 2 - c * s));
      f.innerHTML = `<i role="img" aria-label="Close-up of ${f.dataset.part} on the board" style="width:${W}px;height:${H}px;background-size:${30 * s}px ${50 * s}px;background-position:${at((x0 + x1) / 2, W, 30)}px ${at((y0 + y1) / 2, H, 50)}px"></i>`;
    } else f.innerHTML = `<img src="${p ? `deck2/photos/${p}.webp` : f.dataset.img}" alt="${f.dataset.alt || text.replace(/<[^>]+>/g, "")}">`;
    f.insertAdjacentHTML("beforeend", `<figcaption>${text}${cr ? `<small>Photo: ${cr.by}, ${cr.lic}</small>` : ""}</figcaption>`);
  });
  all(".side > *, .end").forEach(e => { if (!e.classList.contains("now")) e.classList.add("fragment"); });

  // Largest title that fits its space; chapter titles may use two lines
  const ctx = document.createElement("canvas").getContext("2d"), wide = t => { ctx.font = "100px An"; return ctx.measureText(t.toUpperCase()).width / 100; };
  const fit = () => {
    all(".slides > section > h2").forEach(h => { const s = h.parentNode, room = s.querySelector(":scope > .end") && !s.classList.contains("low") ? 1050 : 1740; h.style.fontSize = Math.min(124, Math.floor(room / wide(h.textContent))) + "px"; });
    all(".open > h1").forEach(h => {
      const w = h.textContent.trim().split(" "), one = Math.min(250, 1340 / wide(w.join(" ")));
      let best = [one, [w.join(" ")]];
      for (let i = 1; i < w.length; i++) { const l = [w.slice(0, i).join(" "), w.slice(i).join(" ")], z = Math.min(132, 1340 / Math.max(...l.map(wide))); if (z > best[0]) best = [z, l]; }
      h.style.fontSize = Math.floor(best[0]) + "px"; h.innerHTML = `<span>${best[1].join("<br>")}</span>`;
    });
  };
  document.fonts.load("100px An").then(fit);
})();
