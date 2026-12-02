/* Renders the chart composition, the projects table, the links between them and the project pages. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const PALETTE = ["#4c6fbf", "#7b61c9", "#2a9d8f", "#e76f51", "#e9c46a", "#6a994e", "#5fa8d3", "#c77dff"];

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    const t = f < 0 ? 0 : 255, p = Math.abs(f);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function svgRoot(w, h, label) {
    const s = el("svg", { viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": label });
    s.classList.add("chart");
    return s;
  }

  /* ---------- chart renderers: each draws the project's real data ---------- */

  function bars3d(c, big) {
    const W = 420, H = 300, s = svgRoot(W, H, "3D bar chart: " + c.labels.map((l, i) => l + " " + c.values[i]).join(", ") + " " + c.unit);
    const base = big ? 250 : 262, left = 26, gap = 46, bw = 30, dx = 12, dy = -9;
    const max = Math.max(...c.values), min = 500;
    el("line", { x1: 14, y1: base, x2: W - 6, y2: base, class: "axis" }, s);
    c.values.forEach((v, i) => {
      const hgt = 40 + (v - min) / (max - min) * 170;
      const x = left + i * gap, y = base - hgt, col = PALETTE[i % PALETTE.length];
      const g = el("g", { class: "bar" }, s);
      g.style.setProperty("--d", (i * 70) + "ms");
      el("polygon", { points: `${x + bw},${y} ${x + bw + dx},${y + dy} ${x + bw + dx},${base + dy} ${x + bw},${base}`, fill: shade(col, -0.28) }, g);
      el("polygon", { points: `${x},${y} ${x + dx},${y + dy} ${x + bw + dx},${y + dy} ${x + bw},${y}`, fill: shade(col, 0.3) }, g);
      el("rect", { x, y, width: bw, height: hgt, fill: col }, g);
      const t = el("text", { x: x + bw / 2 + 4, y: y + dy - 6, class: "val", "text-anchor": "middle" }, g);
      t.textContent = v;
      const l = el("text", { x: x + bw / 2, y: base + 16, class: "lab", "text-anchor": "middle" }, s);
      l.textContent = big ? c.labels[i] : c.labels[i].slice(0, 4);
    });
    if (big) { const u = el("text", { x: 14, y: 16, class: "lab" }, s); u.textContent = c.unit; }
    return s;
  }

  function pie3d(c) {
    const W = 320, H = 240, s = svgRoot(W, H, "3D pie chart: " + c.labels.map((l, i) => l + " " + c.values[i]).join(", "));
    const cx = 160, cy = 100, rx = 120, ry = 66, depth = 22;
    const total = c.values.reduce((a, b) => a + b, 0);
    function slicePath(a0, a1, yOff) {
      const x0 = cx + rx * Math.cos(a0), y0 = cy + yOff + ry * Math.sin(a0);
      const x1 = cx + rx * Math.cos(a1), y1 = cy + yOff + ry * Math.sin(a1);
      return `M${cx},${cy + yOff} L${x0},${y0} A${rx},${ry} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1},${y1} Z`;
    }
    const angles = []; let a = -Math.PI / 2 - 0.35;
    c.values.forEach(v => { const b = a + v / total * Math.PI * 2; angles.push([a, b]); a = b; });
    for (let d = depth; d > 0; d -= 2) {
      angles.forEach(([a0, a1], i) => el("path", { d: slicePath(a0, a1, d), fill: shade(c.colors[i], -0.3) }, s));
    }
    angles.forEach(([a0, a1], i) => {
      const off = i === 1 ? 10 : 0, mid = (a0 + a1) / 2;
      const g = el("g", { transform: `translate(${off * Math.cos(mid)},${off * Math.sin(mid)})` }, s);
      el("path", { d: slicePath(a0, a1, 0), fill: c.colors[i] }, g);
      const pct = Math.round(c.values[i] / total * 100);
      const t = el("text", { x: cx + rx * 0.55 * Math.cos(mid), y: cy + ry * 0.55 * Math.sin(mid) + 5, class: "pie-val", "text-anchor": "middle" }, g);
      t.textContent = pct + "%";
    });
    c.labels.forEach((l, i) => {
      el("rect", { x: 70 + i * 110, y: 206, width: 12, height: 12, rx: 3, fill: c.colors[i] }, s);
      const t = el("text", { x: 88 + i * 110, y: 217, class: "lab" }, s); t.textContent = l;
    });
    return s;
  }

  function scatter(c, big) {
    const W = 380, H = 280, s = svgRoot(W, H, "Scatter plot of " + c.points.length + " tracks: " + c.xLabel + " against " + c.yLabel + ", with a rising trend");
    const L = 34, R = W - 12, T = 14, B = H - 34;
    const xs = c.points.map(p => p[0]), ys = c.points.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const X = v => L + (v - x0) / (x1 - x0) * (R - L), Y = v => B - (v - y0) / (y1 - y0) * (B - T);
    for (let i = 0; i <= 4; i++) el("line", { x1: L, x2: R, y1: T + i * (B - T) / 4, y2: T + i * (B - T) / 4, class: "grid" }, s);
    el("line", { x1: L, y1: B, x2: R, y2: B, class: "axis" }, s);
    el("line", { x1: L, y1: T, x2: L, y2: B, class: "axis" }, s);
    c.points.forEach(p => el("circle", { cx: X(p[0]), cy: Y(p[1]), r: 3.4, class: "dot" }, s));
    const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
    let sxy = 0, sxx = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; });
    const b = sxy / sxx, a = my - b * mx;
    el("line", { x1: X(x0), y1: Y(a + b * x0), x2: X(x1), y2: Y(a + b * x1), class: "trend" }, s);
    const tx = el("text", { x: (L + R) / 2, y: H - 8, class: "lab", "text-anchor": "middle" }, s); tx.textContent = c.xLabel;
    const ty = el("text", { x: 12, y: (T + B) / 2, class: "lab", "text-anchor": "middle", transform: `rotate(-90 12 ${(T + B) / 2})` }, s); ty.textContent = c.yLabel;
    if (!big) {
      const lens = el("g", { class: "lens" }, s);
      el("line", { x1: 286, y1: 136, x2: 340, y2: 196, class: "handle" }, lens);
      el("circle", { cx: 252, cy: 100, r: 50, class: "glass" }, lens);
      el("circle", { cx: 252, cy: 100, r: 50, class: "rim" }, lens);
    }
    return s;
  }

  function line(c, big) {
    const W = 400, H = 210, s = svgRoot(W, H, "Line chart of " + c.unit + " by month: " + c.values.join(", "));
    const L = 28, R = W - 14, T = 22, B = H - 28;
    const min = Math.min(...c.values) - 8, max = Math.max(...c.values) + 6;
    const X = i => L + i * (R - L) / (c.values.length - 1), Y = v => B - (v - min) / (max - min) * (B - T);
    for (let i = 0; i < 12; i++) el("line", { x1: X(i), x2: X(i), y1: T - 6, y2: B, class: "grid" }, s);
    for (let i = 0; i <= 4; i++) el("line", { x1: L, x2: R, y1: T + i * (B - T) / 4, y2: T + i * (B - T) / 4, class: "grid" }, s);
    const pts = c.values.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
    el("polygon", { points: `${X(0)},${B} ${pts} ${X(c.values.length - 1)},${B}`, class: "area" }, s);
    el("polyline", { points: pts, class: "ln" }, s);
    c.values.forEach((v, i) => {
      el("circle", { cx: X(i), cy: Y(v), r: 4, class: "pt" }, s);
      if (big || v === Math.max(...c.values)) { const t = el("text", { x: X(i), y: Y(v) - 9, class: "val", "text-anchor": "middle" }, s); t.textContent = "€" + v; }
      const l = el("text", { x: X(i), y: B + 16, class: "lab", "text-anchor": "middle" }, s); l.textContent = c.labels[i];
    });
    const u = el("text", { x: L, y: 12, class: "lab" }, s); u.textContent = c.unit;
    return s;
  }

  function er(c) {
    const W = 340, H = 230, s = svgRoot(W, H, "Database diagram with tables " + c.tables.join(", "));
    const pos = [[20, 18], [128, 92], [236, 18], [236, 166], [20, 166], [128, 186]];
    const links = [[0, 1], [1, 2], [2, 3], [1, 4], [1, 5]];
    links.forEach(([a, b]) => el("line", { x1: pos[a][0] + 42, y1: pos[a][1] + 18, x2: pos[b][0] + 42, y2: pos[b][1] + 18, class: "rel" }, s));
    c.tables.forEach((t, i) => {
      const [x, y] = pos[i];
      const g = el("g", {}, s);
      el("rect", { x, y, width: 84, height: 38, rx: 6, class: "tbl" }, g);
      el("rect", { x, y, width: 84, height: 14, rx: 6, class: "tbl-head" }, g);
      el("rect", { x, y: y + 8, width: 84, height: 6, class: "tbl-head" }, g);
      const tx = el("text", { x: x + 42, y: y + 29, class: "lab", "text-anchor": "middle" }, g); tx.textContent = t;
    });
    return s;
  }

  function phone() {
    const W = 170, H = 250, s = svgRoot(W, H, "Phone with a heart, representing the Mama Care app");
    el("rect", { x: 30, y: 10, width: 110, height: 220, rx: 18, class: "phone" }, s);
    el("rect", { x: 40, y: 30, width: 90, height: 172, rx: 6, class: "screen" }, s);
    el("path", { d: "M85 86 C 70 66, 46 82, 62 102 L85 124 L108 102 C 124 82, 100 66, 85 86 Z", class: "heart" }, s);
    [140, 154, 168, 182].forEach((y, i) => el("rect", { x: 50, y, width: [70, 52, 62, 40][i], height: 6, rx: 3, class: "bar-ui" }, s));
    el("circle", { cx: 85, cy: 216, r: 6, class: "btn-ui" }, s);
    return s;
  }

  const RENDER = { bars3d, pie3d, scatter, line, er, phone };
  function renderChart(p, big) { return RENDER[p.chart.type](p.chart, big); }

  /* ---------- homepage composition ---------- */

  const stage = document.getElementById("projects");
  const tbody = document.getElementById("table-rows");
  const links = document.getElementById("links");

  PROJECTS.forEach((p, i) => {
    const a = document.createElement("a");
    a.href = "#/project/" + p.id;
    a.className = "piece piece-" + p.id;
    a.style.setProperty("--c", p.color);
    a.style.setProperty("--delay", (i * -1.3) + "s");
    a.dataset.id = p.id;
    a.setAttribute("aria-label", p.title + ": " + p.short + " View project");
    a.appendChild(renderChart(p, false));
    const tip = document.createElement("span");
    tip.className = "tip";
    tip.innerHTML = `<strong>${p.title}</strong><span>${p.short}</span><em>View project</em>`;
    a.appendChild(tip);
    stage.appendChild(a);

    const tr = document.createElement("tr");
    tr.dataset.id = p.id;
    tr.innerHTML = `<td><span class="key" style="background:${p.color}"></span><a href="#/project/${p.id}">${p.tableName || p.title}</a></td><td>${p.tableData}</td><td>${p.tableResult}</td>`;
    tbody.appendChild(tr);
  });

  function highlight(id, on) {
    document.querySelectorAll(`[data-id="${id}"]`).forEach(n => n.classList.toggle("hot", on));
  }
  document.querySelectorAll("[data-id]").forEach(n => {
    n.addEventListener("mouseenter", () => highlight(n.dataset.id, true));
    n.addEventListener("mouseleave", () => highlight(n.dataset.id, false));
    n.addEventListener("focusin", () => highlight(n.dataset.id, true));
    n.addEventListener("focusout", () => highlight(n.dataset.id, false));
  });

  /* lines that link every chart to its row in the projects table, like relations in a database */
  function drawLinks() {
    links.innerHTML = "";
    const sb = stage.getBoundingClientRect();
    links.setAttribute("viewBox", `0 0 ${sb.width} ${sb.height}`);
    if (sb.width < 900) return;
    const table = document.getElementById("db").getBoundingClientRect();
    PROJECTS.forEach(p => {
      const piece = stage.querySelector(".piece-" + p.id).getBoundingClientRect();
      const row = tbody.querySelector(`tr[data-id="${p.id}"]`).getBoundingClientRect();
      const pcx = piece.left + piece.width / 2 - sb.left;
      const leftSide = pcx < table.left + table.width / 2 - sb.left;
      const rx = (leftSide ? table.left : table.right) - sb.left;
      const ry = row.top + row.height / 2 - sb.top;
      const px = (leftSide ? piece.right : piece.left) - sb.left;
      const py = Math.min(Math.max(ry, piece.top - sb.top + 20), piece.bottom - sb.top - 20);
      const mx = (px + rx) / 2;
      const g = el("g", { "data-id": p.id, class: "link" }, links);
      g.style.setProperty("--c", p.color);
      el("path", { d: `M${px},${py} C${mx},${py} ${mx},${ry} ${rx},${ry}` }, g);
      el("circle", { cx: px, cy: py, r: 4 }, g);
      el("circle", { cx: rx, cy: ry, r: 4 }, g);
    });
  }
  window.addEventListener("resize", drawLinks);
  window.addEventListener("load", drawLinks);
  if (document.fonts) document.fonts.ready.then(drawLinks);
  drawLinks();

  /* ---------- project pages ---------- */

  const modal = document.getElementById("project");
  const body = document.getElementById("project-body");
  let lastFocus = null;

  function section(title, html) { return html ? `<section class="p-sec"><h3>${title}</h3>${html}</section>` : ""; }
  function list(items) { return items ? "<ul>" + items.map(x => `<li>${x}</li>`).join("") + "</ul>" : ""; }

  function openProject(id) {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return closeProject();
    lastFocus = document.activeElement;
    const d = p.dataset;
    const linkBtns = [
      p.links.live && `<a class="btn primary" href="${p.links.live}">Open the live app</a>`,
      p.links.github && `<a class="btn ${p.links.live ? "" : "primary"}" href="${p.links.github}">GitHub repository</a>`,
      p.links.notebook && `<a class="btn" href="${p.links.notebook}">${p.id === "volleyball" ? "SQL queries" : "Notebook"}</a>`,
      p.links.dataset && `<a class="btn" href="${p.links.dataset}">Dataset</a>`
    ].filter(Boolean).join("");
    body.innerHTML = `
      <header class="p-head" style="--c:${p.color}">
        <h2 id="project-title">${p.title}</h2>
        <p class="p-tools">${p.tools.join(", ")}</p>
        ${p.team ? `<p class="p-team">${p.team}</p>` : `<p class="p-team">Individual project.</p>`}
        <p class="p-overview">${p.overview}</p>
      </header>
      <div class="p-grid">
        <div class="p-text">
          ${section("Research question", `<p>${p.question}</p>`)}
          ${d ? section("Dataset", `<dl class="facts"><dt>Source</dt><dd>${d.source}</dd><dt>Rows</dt><dd>${d.rows}</dd><dt>Columns</dt><dd>${d.columns}</dd><dt>One row is</dt><dd>${d.row}</dd></dl>`) : ""}
          ${section("Data cleaning", p.cleaning && `<p>${p.cleaning}</p>`)}
          ${section("Exploratory analysis", p.eda && `<p>${p.eda}</p>`)}
          ${section("Methods and models", `<p>${p.methods}</p>`)}
          ${section("Key findings", list(p.findings))}
          ${p.limitations ? `<section class="p-sec limits"><h3>Limitations</h3>${list(p.limitations)}</section>` : ""}
          ${section("What I learned", `<p>${p.learned}</p>`)}
          <div class="p-links">${linkBtns}</div>
        </div>
        <div class="p-visuals">
          <figure class="p-chart" style="--c:${p.color}"></figure>
          ${p.image ? `<figure class="p-img"><img src="${p.image.src}" alt="${p.image.alt}" loading="lazy"><figcaption>${p.image.alt}</figcaption></figure>` : ""}
        </div>
      </div>`;
    if (p.chart.type !== "phone") body.querySelector(".p-chart").appendChild(renderChart(p, true));
    else body.querySelector(".p-chart").remove();
    modal.hidden = false;
    document.body.classList.add("locked");
    modal.scrollTop = 0;
    document.getElementById("back").focus();
  }
  function closeProject() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("locked");
    if (lastFocus) lastFocus.focus();
  }
  function route() {
    const m = location.hash.match(/^#\/project\/([\w-]+)/);
    if (m) openProject(m[1]); else closeProject();
  }
  document.getElementById("back").addEventListener("click", () => {
    history.pushState("", document.title, location.pathname + "#projects");
    closeProject();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) document.getElementById("back").click(); });
  window.addEventListener("hashchange", route);
  route();

  /* contact links */
  document.querySelectorAll("[data-contact]").forEach(a => {
    const k = a.dataset.contact;
    a.href = k === "email" ? "mailto:" + PROFILE.email : PROFILE[k];
    if (k === "email" && !a.textContent.trim()) a.textContent = PROFILE.email;
  });
})();
