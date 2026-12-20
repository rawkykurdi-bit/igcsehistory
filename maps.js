/* Built-in maps: drawn in the browser from the site's own map data (world-50m.json, us-states.json).
   Uses d3-geo + topojson-client (local copies). No external requests. */
(function () {
  const USSR = ["Russia", "Ukraine", "Belarus", "Kazakhstan", "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan", "Georgia", "Armenia", "Azerbaijan", "Moldova", "Lithuania", "Latvia", "Estonia"];
  const ALIAS = { USSR, "Soviet Union": USSR, "Yugoslavia": ["Serbia", "Croatia", "Bosnia and Herz.", "Slovenia", "Montenegro", "Macedonia", "Kosovo"], "Czechoslovakia": ["Czechia", "Slovakia"] };
  const COL = { a: "var(--accent)", d: "var(--deep)", g: "var(--gold,#e6b325)", b: "#3b7dd8", r: "#c8102e", n: "#9aa3ad", k: "#2b2f36", o: "#e07b28", p: "#7b4bb7", t: "#178a7a" };
  const PRESET = {
    world: [-170, -58, 180, 80], europe: [-12, 34, 45, 66], ussr: [20, 36, 180, 78], westussr: [14, 40, 62, 66], centraleurope: [2, 45, 26, 56],
    germany: [4, 46.5, 24, 56.5], africa: [-20, -36, 55, 38], horn: [28, 0, 55, 20], eastasia: [95, 15, 150, 55], middleeast: [24, 20, 62, 42],
    gulf: [38, 24, 52, 38], balkans: [12, 39, 26, 47.5], korea: [122, 33, 132, 43.5], congo: [10, -14, 35, 6], suez: [28, 26, 38, 34], usa: null
  };
  let libs = null;
  const once = {};
  function getJSON(url) { return once[url] || (once[url] = fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.json(); })); }
  function loadLibs() { return libs || (libs = Promise.resolve(!!(window.d3 && window.d3.geoPath && window.topojson))); }

  const reg = {}; let n = 0;
  function placeholder(spec) {
    const id = "m" + (++n); reg[id] = spec;
    return `<figure class="mapfig">${spec.title ? `<h4>${window.V.esc(spec.title)}</h4>` : ""}<div class="mapbox" data-mapid="${id}"><div class="maploading">Drawing map…</div></div>
      ${spec.legend !== false && (spec.groups || []).length ? `<div class="legend">${spec.groups.map(g => `<span><i style="background:${COL[g.c] || g.c || COL.a}"></i>${window.V.esc(g.name)}</span>`).join("")}${(spec.arrows || []).some(a => a.legend) ? spec.arrows.filter(a => a.legend).map(a => `<span><i style="background:${COL[a.c] || COL.r};height:4px;border-radius:2px"></i>${window.V.esc(a.legend)}</span>`).join("") : ""}</div>` : ""}
      ${spec.caption ? `<figcaption>${window.V.inline(spec.caption)}</figcaption>` : ""}${spec.ask ? `<p class="small"><b>Look closely:</b> ${window.V.inline(spec.ask)}</p>` : ""}</figure>`;
  }

  async function draw(el) {
    const spec = reg[el.dataset.mapid]; if (!spec || el.dataset.drawn) return; el.dataset.drawn = 1;
    try {
      const ok = await loadLibs(); if (!ok) throw new Error("libs");
      const d3 = window.d3, topo = window.topojson, W = 800, H = spec.h || 480;
      const us = spec.base === "us";
      const data = await getJSON(us ? "us-states.json" : "world-50m.json");
      const feats = us ? topo.feature(data, data.objects.states).features : topo.feature(data, data.objects.countries).features;
      let proj;
      if (us) proj = d3.geoAlbersUsa().fitExtent([[10, 10], [W - 10, H - 10]], topo.feature(data, data.objects.states));
      else {
        const b = Array.isArray(spec.region) ? spec.region : PRESET[spec.region || "europe"];
        const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
        const box = { type: "Feature", geometry: { type: "MultiPoint", coordinates: [[b[0], b[1]], [b[2], b[1]], [b[0], b[3]], [b[2], b[3]], [cx, b[1]], [cx, b[3]]] } };
        proj = (spec.region === "world" ? d3.geoNaturalEarth1() : d3.geoConicEqualArea().parallels([b[1] + (b[3] - b[1]) * .25, b[1] + (b[3] - b[1]) * .75]).rotate([-cx, 0]))
          .fitExtent([[6, 6], [W - 6, H - 6]], box);
      }
      const path = d3.geoPath(proj);
      const colorOf = {};
      (spec.groups || []).forEach(g => g.countries.flatMap(c => ALIAS[c] || [c]).forEach(c => colorOf[c] = COL[g.c] || g.c || COL.a));
      const P = ([lon, lat]) => proj([lon, lat]);
      const esc = window.V.esc;
      let svg = `<svg viewBox="0 0 ${W} ${H}" class="map" role="img" aria-label="${esc(spec.title || "Map")}"><rect width="${W}" height="${H}" fill="var(--sea,#cfe3f3)"/>`;
      svg += feats.map(f => { const nm = f.properties.name, d = path(f); if (!d) return ""; const c = colorOf[nm]; return `<path d="${d}" fill="${c || "var(--land,#f4f1ea)"}" stroke="#fff" stroke-width="${c ? .8 : .6}" opacity="${c ? .92 : 1}"><title>${esc(nm)}</title></path>`; }).join("");
      (spec.areas || []).forEach(a => {
        const ring = a.pts.concat([a.pts[0]]).map(P).filter(Boolean);
        svg += `<path d="M${ring.map(p => p.join(",")).join("L")}Z" fill="${COL[a.c] || COL.r}" fill-opacity="${a.o || .45}" stroke="${COL[a.c] || COL.r}" stroke-width="2" ${a.dash ? 'stroke-dasharray="6 4"' : ""}/>`;
      });
      (spec.lines || []).forEach(a => { const pts = a.pts.map(P).filter(Boolean); svg += `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${COL[a.c] || COL.k}" stroke-width="${a.w || 3.5}" stroke-dasharray="${a.dash ? "8 6" : "none"}" stroke-linecap="round"/>`; });
      const mk = "ah" + el.dataset.mapid;
      svg += `<defs>${Object.keys(COL).map(k => `<marker id="${mk}${k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10z" fill="${COL[k]}"/></marker>`).join("")}</defs>`;
      (spec.arrows || []).forEach(a => {
        const pts = a.pts.map(P).filter(Boolean); if (pts.length < 2) return; const c = a.c || "r";
        let d = `M${pts[0].join(",")}`;
        for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const mx = (x0 + x1) / 2 - (y1 - y0) * .15, my = (y0 + y1) / 2 + (x1 - x0) * .15; d += ` Q${mx},${my} ${x1},${y1}`; }
        svg += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${(a.w || 5) + 3}" stroke-linecap="round" opacity=".7"/><path d="${d}" fill="none" stroke="${COL[c]}" stroke-width="${a.w || 5}" stroke-linecap="round" marker-end="url(#${mk}${c})"/>`;
        if (a.label) { const m = pts[Math.floor(pts.length / 2)] ; svg += txt(m[0], m[1] - 10, a.label, COL[c], 14, "middle"); }
      });
      (spec.markers || []).forEach(m => {
        const p = P([m[0], m[1]]); if (!p) return; const kind = m[3] || "dot";
        if (kind === "star") svg += `<path transform="translate(${p[0]} ${p[1]}) scale(9)" d="M0,-1 0.235,-0.324 0.951,-0.309 0.38,0.124 0.588,0.809 0,0.4 -0.588,0.809 -0.38,0.124 -0.951,-0.309 -0.235,-0.324Z" fill="${COL.r}" stroke="#fff" stroke-width=".15"/>`;
        else if (kind === "x") svg += `<g transform="translate(${p[0]} ${p[1]})" stroke="${COL.k}" stroke-width="3.5"><path d="M-6 -6 L6 6 M6 -6 L-6 6"/></g>`;
        else if (kind === "ring") svg += `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="none" stroke="${COL.r}" stroke-width="3"/><circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${COL.r}"/>`;
        else svg += `<circle cx="${p[0]}" cy="${p[1]}" r="5.5" fill="${COL.k}" stroke="#fff" stroke-width="2"/>`;
        if (m[2]) svg += txt(p[0] + (m[4] || 9), p[1] + (m[5] || 5), m[2], COL.k, 14.5, m[4] < 0 ? "end" : "start");
      });
      (spec.labels || []).forEach(l => { const p = P([l[0], l[1]]); if (p) svg += txt(p[0], p[1], l[2], l[3] ? COL[l[3]] : "#3d4450", l[4] || 15, "middle", true); });
      svg += `<text x="${W - 10}" y="${H - 8}" text-anchor="end" font-size="11" fill="#6b7380" font-family="Public Sans,sans-serif">${esc(spec.note || "Simplified map · modern borders shown for reference")}</text></svg>`;
      el.innerHTML = svg;
    } catch (e) { console.warn(e); el.innerHTML = `<div class="maploading">Map unavailable on this device.</div>`; }
    function txt(x, y, s, c, size, anchor, italic) { return `<text x="${x}" y="${y}" font-family="Archivo,sans-serif" font-weight="700" font-size="${size}" text-anchor="${anchor}" fill="${c}" ${italic ? 'font-style="italic" opacity=".85"' : ""} stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${window.V.esc(s)}</text>`; }
  }
  function hydrate(root) { root.querySelectorAll("[data-mapid]:not([data-drawn])").forEach(draw); }
  window.MAP = { placeholder, hydrate };
})();
