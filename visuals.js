/* Visuals + text helpers */
(function () {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // tiny markup: **bold**, *italic*, blank line = paragraph (only used on our own lesson text)
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
  const paras = arr => (Array.isArray(arr) ? arr : [arr]).filter(x => typeof x === "string" && x).map(p => p.startsWith("- ")
    ? "<ul>" + p.split("\n").map(li => `<li>${inline(li.replace(/^- /, ""))}</li>`).join("") + "</ul>"
    : `<p>${inline(p)}</p>`).join("");

  // ---- Wikipedia lead images (public domain / freely licensed archive photos) ----
  const wikiCache = {};
  // Look up a Wikipedia article's lead image. Tries the main Action API first (CORS via origin=*),
  // then the older REST summary endpoint. Resolves to {src, page} or null.
  function wikiFetch(page) {
    if (wikiCache[page]) return wikiCache[page];
    const t = encodeURIComponent(page);
    const viaAction = () => fetch("https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&prop=pageimages&piprop=thumbnail&pithumbsize=960&redirects=1&origin=*&titles=" + t)
      .then(r => r.ok ? r.json() : null)
      .then(j => { const pg = j && j.query && j.query.pages && j.query.pages[0]; return pg && pg.thumbnail ? { src: pg.thumbnail.source, page: "https://en.wikipedia.org/wiki/" + t } : null; })
      .catch(() => null);
    const viaRest = () => fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + t)
      .then(r => r.ok ? r.json() : null)
      .then(j => j && j.thumbnail ? { src: j.thumbnail.source, page: j.content_urls ? j.content_urls.desktop.page : null } : null)
      .catch(() => null);
    return (wikiCache[page] = viaAction().then(x => x || viaRest()));
  }
  function hydrateWiki(root) {
    root.querySelectorAll("[data-wiki]:not([data-done])").forEach(el => {
      el.dataset.done = 1;
      const page = el.dataset.wiki;
      const t = setTimeout(() => el.classList.add("nofetch"), 6000);
      wikiFetch(page).then(j => {
        clearTimeout(t);
        if (!j || !j.src) { const f = el.querySelector(".ph-fallback small"); if (f) f.textContent = "Photo unavailable: open the source link to view it"; return; }
        const img = new Image(); img.alt = el.dataset.alt || page.replace(/_/g, " "); img.loading = "lazy"; img.referrerPolicy = "no-referrer";
        img.onload = () => { el.innerHTML = ""; el.appendChild(img); };
        img.src = j.src;
        const link = el.closest("figure") && el.closest("figure").querySelector(".credit");
        if (link && j.page) link.href = j.page;
      });
    });
  }

  function chartBars(v) {
    const max = Math.max(...v.data.flatMap(r => r.slice(1).filter(x => typeof x === "number")));
    const two = v.series && v.series.length > 1;
    return `<figure><h4>${esc(v.title)}</h4>
      ${two ? `<div class="legend">${v.series.map((s, i) => `<span><i style="background:${i ? "var(--deep)" : "var(--accent)"}"></i>${esc(s)}</span>`).join("")}</div>` : ""}
      <div class="bars">${v.data.map(r => `<div class="row"><span>${esc(r[0])}</span><div>${r.slice(1).map((x, i) =>
        `<div class="trk" style="margin-bottom:${two ? 4 : 0}px"><div class="fill ${i ? "b" : ""}" style="width:${Math.max(4, x / max * 100)}%">${esc(x)}</div></div>`).join("")}</div></div>`).join("")}</div>
      <figcaption>${esc(v.unit || "")}${v.note ? " · " + esc(v.note) : ""}</figcaption></figure>`;
  }

  function render(v) {
    if (!v) return "";
    switch (v.t) {
      case "wiki":
        return `<figure class="wiki"><div class="ph" data-wiki="${esc(v.page)}" data-alt="${esc(v.title)}">
            <div class="ph-fallback">${esc(v.title)}<small>Loading archive photo…</small></div></div>
          <div class="tx"><h4>${esc(v.title)}</h4>${paras(v.caption || "")}
          ${v.ask ? `<p><b>Look closely:</b> ${inline(v.ask)}</p>` : ""}
          <a class="credit small muted" href="https://en.wikipedia.org/wiki/${encodeURIComponent(v.page)}" target="_blank" rel="noopener">Image source and licence: Wikipedia / Wikimedia Commons ↗</a></div></figure>`;
      case "timeline":
        return `<figure>${v.title ? `<h4>${esc(v.title)}</h4>` : ""}<div class="tl">${v.items.map(([d, t]) => `<div><b>${esc(d)}</b>${inline(t)}</div>`).join("")}</div></figure>`;
      case "bars": return chartBars(v);
      case "compare":
        return `<figure>${v.title ? `<h4>${esc(v.title)}</h4>` : ""}<div class="cmp">${v.cols.map(c => `<div><h4>${esc(c.h)}</h4><ul>${c.items.map(i => `<li>${inline(i)}</li>`).join("")}</ul></div>`).join("")}</div></figure>`;
      case "flow":
        return `<figure>${v.title ? `<h4>${esc(v.title)}</h4>` : ""}<div class="flow">${v.items.map(([h, t]) => `<div><b>${esc(h)}</b>${inline(t)}</div>`).join("")}</div></figure>`;
      case "svg": return `<figure>${v.svg}${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ""}</figure>`;
      default: return "";
    }
  }

  // decorative poster art for covers/heroes (drawn, no external images)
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
      <rect width="${w}" height="${h}" fill="transparent"/>
      ${sh}
      <g font-family="Archivo, sans-serif" font-weight="800" fill="#fff" opacity=".16" font-size="${h * .17}">
        ${yrs.map((y, i) => `<text x="${w * .04 + i * w * .23}" y="${h * .2 + (i % 2) * h * .12}">${y}</text>`).join("")}</g>
      <line x1="0" y1="${h * .9}" x2="${w}" y2="${h * .9}" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-dasharray="2 8"/>
    </svg>`;
  }

  window.V = { esc, inline, paras, render, hydrateWiki, poster };
})();
