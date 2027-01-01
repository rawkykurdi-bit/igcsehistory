/* Visuals + text helpers. Everything here is drawn by the app itself: no external images or requests. */
(function () {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const paras = arr => (Array.isArray(arr) ? arr : [arr]).filter(x => typeof x === "string" && x).map(p => p.startsWith("- ")
    ? "<ul>" + p.split("\n").map(li => `<li>${inline(li.replace(/^- /, ""))}</li>`).join("") + "</ul>"
    : `<p>${inline(p)}</p>`).join("");
  const PAL = ["var(--accent)", "var(--deep)", "var(--gold,#e6b325)", "#3b7dd8", "#178a7a", "#7b4bb7", "#9aa3ad", "#e07b28"];
  const cap = v => `${v.caption ? `<figcaption>${inline(v.caption)}</figcaption>` : ""}${v.ask ? `<p class="small look"><b>Look closely:</b> ${inline(v.ask)}</p>` : ""}`;
  const head = v => v.title ? `<h4>${esc(v.title)}</h4>` : "";
  const initials = n => n.replace(/\(.*?\)/g, "").split(/\s+/).filter(w => /^[A-Z]/.test(w)).map(w => w[0]).slice(-2).join("");

  function bars(v) {
    const max = Math.max(...v.data.flatMap(r => r.slice(1).filter(x => typeof x === "number")));
    const two = v.series && v.series.length > 1;
    return `<figure>${head(v)}
      ${two ? `<div class="legend">${v.series.map((s, i) => `<span><i style="background:${i ? "var(--deep)" : "var(--accent)"}"></i>${esc(s)}</span>`).join("")}</div>` : ""}
      <div class="bars">${v.data.map(r => `<div class="row"><span>${esc(r[0])}</span><div>${r.slice(1).map((x, i) =>
        `<div class="trk" style="margin-bottom:${two ? 4 : 0}px"><div class="fill ${i ? "b" : ""}" style="width:${Math.max(4, x / max * 100)}%">${esc(x.toLocaleString ? x.toLocaleString("en-GB") : x)}</div></div>`).join("")}</div></div>`).join("")}</div>
      <figcaption>${esc(v.unit || "")}${v.note ? " · " + esc(v.note) : ""}</figcaption>${v.ask ? `<p class="small look"><b>Look closely:</b> ${inline(v.ask)}</p>` : ""}</figure>`;
  }

  function line(v) {
    const W = 800, H = 380, L = 70, R = 30, T = 24, B = 48;
    const xs = [...new Set(v.series.flatMap(s => s.data.map(d => d[0])))].sort((a, b) => a - b);
    const ys = v.series.flatMap(s => s.data.map(d => d[1]));
    const log = v.log, x0 = xs[0], x1 = xs[xs.length - 1];
    const ymin = log ? Math.max(1e-9, Math.min(...ys)) : Math.min(0, Math.min(...ys)), ymax = Math.max(...ys) * (log ? 1 : 1.08);
    const fx = v.cat ? (x => L + xs.indexOf(x) / Math.max(1, xs.length - 1) * (W - L - R)) : (x => L + (x - x0) / (x1 - x0 || 1) * (W - L - R));
    const fy = y => log ? T + (1 - (Math.log10(y) - Math.log10(ymin)) / (Math.log10(ymax) - Math.log10(ymin) || 1)) * (H - T - B) : T + (1 - (y - ymin) / (ymax - ymin || 1)) * (H - T - B);
    const ticks = log ? (() => { const t = []; for (let e = Math.floor(Math.log10(ymin)); e <= Math.ceil(Math.log10(ymax)); e++) t.push(10 ** e); return t.filter(t => t >= ymin / 1.01 && t <= ymax * 1.01); })()
      : Array.from({ length: 5 }, (_, i) => ymin + (ymax - ymin) * i / 4);
    const fmt = n => { const a = Math.abs(n); return a >= 1e12 ? (n / 1e12).toFixed(0) + " trillion" : a >= 1e9 ? (n / 1e9).toFixed(0) + " bn" : a >= 1e6 ? (n / 1e6).toFixed(a >= 1e7 ? 0 : 1) + " m" : a >= 1e4 ? Math.round(n / 1e3) + "k" : Math.round(n * 10) / 10; };
    const xlab = xs.length > 12 ? xs.filter((_, i) => i % Math.ceil(xs.length / 10) === 0 || i === xs.length - 1) : xs;
    return `<figure>${head(v)}${v.series.length > 1 ? `<div class="legend">${v.series.map((s, i) => `<span><i style="background:${PAL[i]}"></i>${esc(s.name)}</span>`).join("")}</div>` : ""}
      <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(v.title || "Line chart")}">
      ${ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${fy(t)}" y2="${fy(t)}" stroke="currentColor" opacity=".12"/><text x="${L - 8}" y="${fy(t) + 4}" text-anchor="end" font-size="13" fill="currentColor" opacity=".7">${esc(fmt(t))}</text>`).join("")}
      ${xlab.map(x => `<text x="${fx(x)}" y="${H - B + 22}" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">${esc(v.xfmt ? v.xfmt(x) : x)}</text>`).join("")}
      ${(v.bands || []).map(b => `<rect x="${fx(b[0])}" y="${T}" width="${fx(b[1]) - fx(b[0])}" height="${H - T - B}" fill="var(--accent)" opacity=".08"/><text x="${(fx(b[0]) + fx(b[1])) / 2}" y="${T + 16}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".7">${esc(b[2])}</text>`).join("")}
      ${v.series.map((s, i) => `<polyline points="${s.data.map(d => fx(d[0]) + "," + fy(d[1])).join(" ")}" fill="none" stroke="${PAL[i]}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${s.data.map(d => `<circle cx="${fx(d[0])}" cy="${fy(d[1])}" r="4.5" fill="${PAL[i]}"><title>${esc(d[0] + ": " + d[1])}</title></circle>`).join("")}`).join("")}
      ${(v.notes || []).map(([x, y, t]) => `<g><circle cx="${fx(x)}" cy="${fy(y)}" r="8" fill="none" stroke="var(--accent)" stroke-width="2"/><text x="${fx(x) + (fx(x) > W * .7 ? -12 : 12)}" y="${fy(y) - 10}" text-anchor="${fx(x) > W * .7 ? "end" : "start"}" font-size="14" font-weight="700" fill="currentColor" stroke="var(--bg)" stroke-width="4" paint-order="stroke">${esc(t)}</text></g>`).join("")}
      <line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="currentColor" opacity=".4"/></svg>
      <figcaption>${esc(v.unit || "")}${log ? " · note: each step up the scale is ten times bigger" : ""}${v.note ? " · " + esc(v.note) : ""}</figcaption>${v.ask ? `<p class="small look"><b>Look closely:</b> ${inline(v.ask)}</p>` : ""}</figure>`;
  }

  function donut(v) {
    const tot = v.data.reduce((a, d) => a + d[1], 0); let a0 = -Math.PI / 2;
    const arcs = v.data.map((d, i) => { const a1 = a0 + d[1] / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0, r = 120, ri = 70;
      const p = (a, rr) => `${150 + rr * Math.cos(a)},${150 + rr * Math.sin(a)}`;
      const s = `<path d="M${p(a0, r)} A${r},${r} 0 ${big} 1 ${p(a1, r)} L${p(a1, ri)} A${ri},${ri} 0 ${big} 0 ${p(a0, ri)}Z" fill="${d[2] || PAL[i % PAL.length]}" stroke="var(--bg)" stroke-width="2"><title>${esc(d[0] + ": " + d[1])}</title></path>`; a0 = a1; return s; }).join("");
    return `<figure>${head(v)}<div class="donutwrap"><svg viewBox="0 0 300 300" class="donut" role="img" aria-label="${esc(v.title || "")}">${arcs}<text x="150" y="146" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor" font-family="Archivo,sans-serif">${esc(v.center || tot)}</text><text x="150" y="172" text-anchor="middle" font-size="14" fill="currentColor" opacity=".7">${esc(v.centerLabel || "total")}</text></svg>
      <ul class="dlegend">${v.data.map((d, i) => `<li><i style="background:${d[2] || PAL[i % PAL.length]}"></i><b>${esc(d[0])}</b><span>${esc(d[1])}${v.pct ? " (" + Math.round(d[1] / tot * 100) + "%)" : ""}</span></li>`).join("")}</ul></div>${cap(v)}</figure>`;
  }

  const slug = n => String(n).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function profile(v) {
    return `<figure class="profile"><div class="pf-side"><span class="pf-mono">${esc(v.mono || initials(v.name))}</span><img class="pf-photo" src="people/${slug(v.name)}.jpg" alt="${esc(v.name)}" loading="lazy" onerror="this.remove()"><span class="pf-dates">${esc(v.dates || "")}</span></div>
      <div class="pf-main"><div class="pf-role">${esc(v.role || "")}</div><h4>${esc(v.name)}</h4>${v.facts ? `<ul>${v.facts.map(f => `<li>${inline(f)}</li>`).join("")}</ul>` : ""}
      ${v.quote ? `<blockquote>${inline(v.quote)}</blockquote>` : ""}${v.verdict ? `<p class="pf-verdict"><b>Why they matter:</b> ${inline(v.verdict)}</p>` : ""}</div></figure>`;
  }
  const people = v => `<figure>${head(v)}<div class="people">${v.items.map(p => profile(p)).join("")}</div>${cap(v)}</figure>`;

  const stats = v => `<figure>${head(v)}<div class="statrow">${v.items.map(([n, l]) => `<div><b>${esc(n)}</b><span>${inline(l)}</span></div>`).join("")}</div>${cap(v)}</figure>`;
  const pyramid = v => `<figure>${head(v)}<div class="pyr">${v.levels.map((l, i) => `<div style="width:${30 + i * (70 / Math.max(1, v.levels.length - 1))}%"><b>${esc(l[0])}</b>${l[1] ? `<span>${inline(l[1])}</span>` : ""}</div>`).join("")}</div>${cap(v)}</figure>`;
  function web(v) {
    const N = v.nodes.length, cx = 400, cy = 230, rx = 290, ry = 165;
    return `<figure>${head(v)}<div class="web"><svg viewBox="0 0 800 460" aria-hidden="true">${v.nodes.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return `<line x1="${cx}" y1="${cy}" x2="${cx + rx * Math.cos(a)}" y2="${cy + ry * Math.sin(a)}" stroke="var(--accent)" stroke-width="3" opacity=".35"/>`; }).join("")}</svg>
      <div class="web-c">${esc(v.center)}</div>${v.nodes.map((nd, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return `<div class="web-n" style="left:${(cx + rx * Math.cos(a)) / 8}%;top:${(cy + ry * Math.sin(a)) / 4.6}%"><b>${esc(nd[0])}</b>${nd[1] ? `<span>${inline(nd[1])}</span>` : ""}</div>`; }).join("")}</div>${cap(v)}</figure>`;
  }
  const photo = v => `<figure class="scene photo"><img src="${esc(v.src)}" alt="${esc(v.alt || v.title || "")}" loading="lazy">${v.title ? `<div class="scene-t"><b>${esc(v.title)}</b>${v.sub ? `<span>${esc(v.sub)}</span>` : ""}</div>` : ""}</figure><div class="scene-cap">${v.credit ? `<p class="credit">Photo: ${esc(v.credit)} · ${esc(v.lic || "Public domain")}${v.lic ? " · via Wikimedia Commons" : ""}</p>` : ""}${cap(v)}</div>`;
  const scene = v => `<figure class="scene">${window.ART.scene(v.art, v.opt)}${v.title ? `<div class="scene-t"><b>${esc(v.title)}</b>${v.sub ? `<span>${esc(v.sub)}</span>` : ""}</div>` : ""}</figure>${(v.caption || v.ask) ? `<div class="scene-cap">${cap(v)}</div>` : ""}`;

  function render(v) {
    if (!v) return "";
    switch (v.t) {
      case "scene": return scene(v);
      case "photo": return photo(v);
      case "map": return window.MAP.placeholder(v);
      case "profile": return `<figure>${profile(v)}${cap(v)}</figure>`;
      case "people": return people(v);
      case "line": return line(v);
      case "donut": return donut(v);
      case "stats": return stats(v);
      case "pyramid": return pyramid(v);
      case "web": return web(v);
      case "bars": return bars(v);
      case "wiki": // legacy: never fetch; show a profile-style card
        return `<figure>${profile({ name: v.title, role: "", facts: [v.caption].flat().filter(Boolean) })}${v.ask ? `<p class="small look"><b>Look closely:</b> ${inline(v.ask)}</p>` : ""}</figure>`;
      case "timeline":
        return `<figure>${head(v)}<div class="tl">${v.items.map(([d, t]) => `<div><b>${esc(d)}</b>${inline(t)}</div>`).join("")}</div>${cap(v)}</figure>`;
      case "compare":
        return `<figure>${head(v)}<div class="cmp">${v.cols.map(c => `<div><h4>${esc(c.h)}</h4><ul>${c.items.map(i => `<li>${inline(i)}</li>`).join("")}</ul></div>`).join("")}</div>${cap(v)}</figure>`;
      case "flow":
        return `<figure>${head(v)}<div class="flow">${v.items.map(([h, t]) => `<div><b>${esc(h)}</b>${inline(t)}</div>`).join("")}</div>${cap(v)}</figure>`;
      case "svg": return `<figure>${v.svg}${cap(v)}</figure>`;
      default: return "";
    }
  }
  function hydrate(root) { if (window.MAP) window.MAP.hydrate(root); }

  // decorative poster art for covers/heroes
  function poster(kind, w = 600, h = 340) {
    const k = { ussr: ["#c8281e", "#f2c14e"], germany: ["#c9c9c9", "#c8281e"], usa: ["#e8eef9", "#c8281e"], un: ["#7cc4ef", "#ffffff"], home: ["#d6402b", "#f2c14e"] }[kind] || ["#fff", "#f2c14e"];
    const yrs = { ussr: ["1924", "1929", "1941", "1953"], germany: ["1918", "1923", "1933", "1945"], usa: ["1918", "1929", "1933", "1941"], un: ["1919", "1945", "1989", "2011"], home: ["1918", "1945", "1989", "2011"] }[kind] || [];
    const sh = {
      ussr: `<g transform="translate(${w * .72} ${h * .42})"><circle r="${h * .3}" fill="${k[0]}"/><polygon transform="scale(${h * .22})" points="0,-1 0.235,-0.324 0.951,-0.309 0.38,0.124 0.588,0.809 0,0.4 -0.588,0.809 -0.38,0.124 -0.951,-0.309 -0.235,-0.324" fill="${k[1]}"/></g>
             <g fill="${k[0]}" opacity=".9"><rect x="${w * .08}" y="${h * .55}" width="34" height="${h * .45}"/><rect x="${w * .16}" y="${h * .42}" width="22" height="${h * .58}"/><rect x="${w * .22}" y="${h * .62}" width="60" height="${h * .38}"/><rect x="${w * .17}" y="${h * .3}" width="8" height="${h * .14}"/></g>`,
      germany: `<g transform="translate(${w * .72} ${h * .45})"><rect x="-${h * .3}" y="-${h * .32}" width="${h * .6}" height="${h * .64}" fill="none" stroke="${k[0]}" stroke-width="6"/><rect x="-${h * .2}" y="-${h * .2}" width="${h * .4}" height="${h * .12}" fill="${k[1]}"/><rect x="-${h * .2}" y="-${h * .02}" width="${h * .4}" height="${h * .12}" fill="${k[0]}"/></g>`,
      usa: `<g transform="translate(${w * .72} ${h * .45})">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="-${h * .32}" y="${-h * .3 + i * h * .09}" width="${h * .64}" height="${h * .045}" fill="${i % 2 ? k[0] : k[1]}"/>`).join("")}<path d="M-${h * .34} ${h * .32} L-${h * .1} ${h * .05} L${h * .05} ${h * .18} L${h * .34} -${h * .2}" stroke="#f2c14e" stroke-width="7" fill="none"/></g>`,
      un: `<g transform="translate(${w * .72} ${h * .45})" fill="none" stroke="${k[0]}" stroke-width="5"><circle r="${h * .3}"/><ellipse rx="${h * .14}" ry="${h * .3}"/><path d="M-${h * .3} 0 H${h * .3} M-${h * .26} -${h * .15} H${h * .26} M-${h * .26} ${h * .15} H${h * .26}"/></g>`,
      home: `<g transform="translate(${w * .7} ${h * .44})"><circle r="${h * .3}" fill="none" stroke="${k[1]}" stroke-width="5"/><path d="M0 -${h * .3} V${h * .3} M-${h * .3} 0 H${h * .3}" stroke="${k[1]}" stroke-width="3" opacity=".6"/><circle r="12" fill="${k[0]}"/></g>`
    }[kind] || "";
    return `<svg class="bg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="${w}" height="${h}" fill="transparent"/>${sh}
      <g font-family="Archivo, sans-serif" font-weight="800" fill="#fff" opacity=".16" font-size="${h * .17}">
        ${yrs.map((y, i) => `<text x="${w * .04 + i * w * .23}" y="${h * .2 + (i % 2) * h * .12}">${y}</text>`).join("")}</g>
      <line x1="0" y1="${h * .9}" x2="${w}" y2="${h * .9}" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-dasharray="2 8"/></svg>`;
  }

  window.V = { esc, inline, paras, render, hydrateWiki: hydrate, hydrate, poster };
})();
