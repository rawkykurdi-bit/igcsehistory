/* Present in class: turns a lesson into board-ready slides with click-to-reveal, timer, name picker and a presenter view. */
(function () {
  const esc = s => window.V.esc(s), inl = s => window.V.inline(s);
  const W = 1600, H = 900;
  let S = null; // current session

  /* ---------- building the slides from a lesson ---------- */
  const sentences = t => (String(t).replace(/\n- /g, " ").replace(/^- /, "").match(/[^.!?]+[.!?]+(\s|$)/g) || [t]).map(x => x.trim());
  function autoBullets(L, sec) {
    const simp = (window.SIMPLE || {})[L.id] || {};
    const src = simp[sec.h] || sec.p || [];
    const out = [];
    for (const para of src) {
      if (/^- /m.test(para)) { para.split(/\n/).filter(l => /^- /.test(l)).forEach(l => out.push(l.slice(2))); }
      else out.push(...sentences(para).slice(0, 2));
      if (out.length >= 4) break;
    }
    return out.slice(0, 4).map(b => b.length > 150 ? b.slice(0, 147).replace(/\s\S*$/, "") + "…" : b);
  }
  function visualOf(L, h) { const s = L.learn.find(x => x.h === h); return s && (s.v2 || s.v); }

  function build(id) {
    const L = window.LESSONS[id], A = (window.SLIDES || {})[id] || {}, N = A.notes || {};
    const ph = (window.LPHOTOS || {})[id];
    const book = window.COURSE && window.COURSE.books[L.book];
    const slides = [];
    const add = (o) => slides.push(o);
    const kick = t => `<div class="pz-kick">${t}</div>`;

    add({ t: "Title", cls: "pz-title", notes: N.title || L.teacher && L.teacher.think || "",
      html: `${ph ? `<img class="pz-bg" src="${esc(ph.src)}" alt="">` : ""}<div class="pz-title-in">
        <div class="pz-kick">${esc(book ? book.title || "" : "")} · Chapter ${L.ch} · Lesson ${L.ch}.${L.n}</div>
        <h1>${esc(L.title)}</h1>
        <div class="pz-eq"><span>Essential question</span><q>${esc(L.eq)}</q></div></div>` });

    const st = A.starter || { q: (L.hook && L.hook.visual && L.hook.visual.ask) || (window.WHYNOW && window.WHYNOW[id] && window.WHYNOW[id][2]) || L.eq, mins: 3 };
    add({ t: "Do now", cls: "pz-starter", notes: st.note || "Give students a few minutes, then take two or three answers.",
      html: `${kick("Do now · " + st.mins + " minutes")}<p class="pz-big">${inl(st.q)}</p><button class="pz-tbtn" data-timer="${st.mins}">▶ Start ${st.mins}-minute timer</button>` });

    add({ t: "Today", cls: "pz-obj", notes: N.objectives || "",
      html: `${kick("Today you will")}<ol class="pz-list">${L.objectives.map(o => `<li class="pz-f">${inl(o)}</li>`).join("")}</ol>` });

    const pts = A.points || L.learn.filter(s => !/not in the exam/i.test(s.h)).slice(0, 6).map(s => ({ h: s.h, visual: (s.v2 || s.v) ? s.h : null, b: autoBullets(L, s) }));
    pts.forEach((p, i) => {
      let vis = p.visual ? visualOf(L, p.visual) : null;
      if (vis && vis.t === "timeline" && p.b && p.b.length) vis = null;
      const visHtml = !vis ? "" : vis.t === "timeline"
        ? `<ol class="pz-tl">${vis.items.map(([d, t]) => `<li class="pz-f"><b>${esc(d)}</b><span>${inl(t)}</span></li>`).join("")}</ol>`
        : `<div class="pz-vis">${window.V.render(vis)}</div>`;
      add({ t: p.h, cls: "pz-point" + (vis ? " has-vis" : "") + (vis && !(p.b && p.b.length) ? " vis-only" : "") + (vis && vis.t === "timeline" ? " pz-tlslide" : ""), notes: p.note || "",
        html: `${kick((p.kicker ? p.kicker + " · " : "") + "Key point " + (i + 1) + " of " + pts.length)}<h2>${inl(p.h)}</h2>
          <div class="pz-cols">${p.b && p.b.length ? `<ul class="pz-list">${p.b.map(b => `<li class="pz-f">${inl(b)}</li>`).join("")}</ul>` : ""}${visHtml}</div>` });
    });

    if (ph) add({ t: "Look closely", cls: "pz-photo", notes: N.photo || "",
      html: `<figure class="pz-fig"><img src="${esc(ph.src)}" alt="${esc(ph.title)}" data-zoom><figcaption><b>${esc(ph.title)}</b><span>${esc(ph.credit || "")}${ph.lic ? " · " + esc(ph.lic) : ""}</span></figcaption></figure>
        <div class="pz-side">${kick("Look closely")}<p class="pz-mid">${inl(ph.ask)}</p><p class="pz-f pz-cap">${inl(ph.caption)}</p><p class="pz-hint">Tap the photo to zoom</p></div>` });

    const src = (L.do || []).find(d => d.t === "source" && d.src && d.qs);
    if (src) add({ t: "Source work", cls: "pz-source", notes: N.source || "",
      html: `${kick(esc(src.title.replace(/^Source work:\s*/i, "Source work · ")))}
        <div class="pz-cols"><blockquote class="pz-src"><b>${esc(src.src.label)}</b>${(src.src.text || []).map(t => `<p>${inl(t)}</p>`).join("")}<cite>${esc(src.src.origin || "")}</cite></blockquote>
        <ol class="pz-qs">${src.qs.map(q => `<li><p>${inl(q.q)}</p><div class="pz-f pz-ans">${(q.a || []).map(inl).join(" ")}</div></li>`).join("")}</ol></div>` });

    if (L.terms && L.terms.length) {
      const G = window.GLOSS || {};
      add({ t: "Key terms", cls: "pz-terms", notes: N.terms || "Tap a card to show its meaning.",
        html: `${kick("Key terms · tap a card")}<button class="pz-gl" data-gl>کوردی · العربية</button><div class="pz-tgrid n${Math.min(L.terms.length, 9)}">${L.terms.slice(0, 9).map(([t, d]) => `<button class="pz-term"><b>${esc(t)}</b><span class="pz-def">${esc(d)}</span>${G[t] ? `<span class="pz-tr"><i lang="ckb">${esc(G[t][0])}</i><i lang="ar">${esc(G[t][1])}</i></span>` : ""}</button>`).join("")}</div>` });
    }

    const sort = (L.do || []).find(d => d.t === "sort" && d.buckets && d.buckets.length === 2);
    if (sort) add({ t: "Sort it", cls: "pz-sort", notes: N.sort || "Ask the class to decide each card before it moves.",
      html: `${kick(esc(sort.title))}<div class="pz-pool">${sort.items.map(([t, b], i) => `<div class="pz-card pz-f" data-place="${b}">${inl(t)}</div>`).join("")}</div>
        <div class="pz-buckets">${sort.buckets.map((b, i) => `<div class="pz-bk" data-b="${i}"><h3>${esc(b)}</h3><div class="pz-bin"></div></div>`).join("")}</div>` });

    (L.check || []).slice(0, 3).forEach((q, i) => add({ t: "Quick check " + (i + 1), cls: "pz-mcq", notes: "Ask for a show of fingers (1–4) before revealing. " + (q.why || ""),
      html: `${kick("Quick check · " + (i + 1) + " of " + Math.min(3, L.check.length))}<h2 class="pz-q">${inl(q.q)}</h2>
        <div class="pz-opts">${q.o.map((o, j) => `<div class="pz-opt${j === q.a ? " ok" : ""}"><b>${j + 1}</b>${inl(o)}</div>`).join("")}</div><div class="pz-f pz-why" data-mcq>${inl(q.why || "")}</div>` }));

    const disc = L.review && L.review.discuss && L.review.discuss[0];
    if (disc) add({ t: "Think, pair, share", cls: "pz-tps", notes: N.discuss || "",
      html: `${kick("Think · pair · share")}<p class="pz-big">${inl(disc)}</p>
        <div class="pz-phases"><button data-timer="1"><b>Think</b><span>1 min, on your own</span></button><button data-timer="2"><b>Pair</b><span>2 min, with a partner</span></button><button data-pick><b>Share</b><span>pick a name</span></button></div>` });

    const ex = L.exam;
    if (ex) {
      const mk = { a: 6, b: 8, c: 16, int: 16, chg: 16, src: 8, feat: 6 }[ex.type];
      add({ t: "Exam question", cls: "pz-exam", notes: N.exam || "",
        html: `${kick("Exam practice" + (mk ? " · " + mk + " marks" : ""))}<h2 class="pz-examq">${inl(ex.q)}</h2>
          ${ex.plan ? `<div class="pz-plan"><span>Plan</span><ul>${ex.plan.map(p => `<li class="pz-f">${inl(p)}</li>`).join("")}</ul></div>` : ""}` });
      if (ex.model && ex.model.length) {
        const mn = A.model || [];
        const pages = []; let cur = [], len = 0;
        ex.model.forEach((p, i) => { const l = p.length + (mn[i] ? 160 : 0); if (cur.length && (len + l > 1000 || cur.length >= 3)) { pages.push(cur); cur = []; len = 0; } cur.push(i); len += l; });
        if (cur.length) pages.push(cur);
        pages.forEach((pg, k) => add({ t: "Model answer" + (pages.length > 1 ? " " + (k + 1) : ""), cls: "pz-model", notes: N.model || "Reveal one paragraph at a time and ask what makes it strong.",
          html: `${kick("Model answer · top level" + (pages.length > 1 ? " · part " + (k + 1) + " of " + pages.length : ""))}<div class="pz-paras">${pg.map(i => `<div class="pz-f pz-para"><p>${inl(ex.model[i])}</p>${mn[i] ? `<ul class="pz-marg">${mn[i].map(m => `<li>${inl(m)}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div>` }));
      }
    }

    add({ t: "Exit ticket", cls: "pz-exit", notes: N.exit || (L.teacher && L.teacher.review) || "",
      html: `${kick("Exit ticket")}<p class="pz-big">${inl(A.exit || L.eq)}</p><p class="pz-sub">Answer on the exit ticket in the app, step 6 of this lesson.</p>` });
    return slides;
  }

  /* ---------- the player ---------- */
  function open(id) {
    if (S) close();
    const L = window.LESSONS[id]; if (!L) return;
    const slides = build(id);
    const root = document.createElement("div");
    root.className = "pz"; root.dataset.book = L.book;
    const acc = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#8a1f2b";
    root.style.setProperty("--pa", acc);
    root.innerHTML = `<div class="pz-stage" role="region" aria-roledescription="slides"></div>
      <div class="pz-blank" hidden><span>Eyes on me</span></div>
      <div class="pz-bar"><div class="pz-prog"><i></i></div>
        <div class="pz-ctl">
          <button data-c="prev" title="Back (←)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><span class="pz-no"></span><button data-c="next" title="Next (→ or space)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>
          <span class="pz-sep"></span>
          <button data-c="grid" title="All slides (G)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/></svg></button><button data-c="timer" title="Timer (T)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M9.5 2.8h5"/></svg></button><button data-c="pick" title="Pick a name (N)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8"/></svg></button>
          <button data-c="blank" title="Blank screen (B)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="11.5" rx="1.5"/><path d="M8 20h8M4.5 5.8l15 10"/></svg></button><button data-c="notes" title="Presenter view with notes (P)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4.5"/></svg></button><button data-c="full" title="Full screen (F)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
          <span class="pz-sep"></span><button data-c="exit" title="Exit (Esc)"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div></div>
      <div class="pz-clock" hidden></div>
      <div class="pz-over" hidden></div>
      <div class="pz-zoom" hidden><img alt=""></div>`;
    document.documentElement.appendChild(root);
    document.documentElement.classList.add("pz-on");
    S = { id, L, slides, root, i: 0, frag: 0, t0: Date.now(), timer: null, names: null };
    try { const pos = JSON.parse(localStorage.getItem("hx_pz_pos") || "{}")[id]; if (pos > 0 && pos < slides.length) { S.i = pos; toast(`Carried on from slide ${pos + 1}. <button data-c="restart">Start from the beginning</button>`); } } catch (e) {}
    fit(); show(S.i, false);
    window.addEventListener("resize", fit);
    document.addEventListener("keydown", key, true);
    root.addEventListener("click", click);
    let idle = 0; const wake = () => { root.classList.add("awake"); clearTimeout(idle); idle = setTimeout(() => root.classList.remove("awake"), 2600); };
    root.addEventListener("pointermove", wake); root.addEventListener("pointerdown", wake); wake();
    let sx = 0, sy = 0;
    root.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    root.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) dx < 0 ? next() : prev(); });
    try { document.documentElement.requestFullscreen && document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
  }
  function close() {
    if (!S) return;
    clearInterval(S.timer); S.root.remove(); document.documentElement.classList.remove("pz-on");
    window.removeEventListener("resize", fit); document.removeEventListener("keydown", key, true);
    try { S.win && !S.win.closed && S.win.close(); } catch (e) {}
    try { document.fullscreenElement && document.exitFullscreen(); } catch (e) {}
    S = null;
  }
  function fit() {
    if (!S) return;
    const vw = window.innerWidth, vh = window.innerHeight - 0;
    const k = Math.min(vw / W, vh / H);
    const st = S.root.querySelector(".pz-stage");
    st.style.transform = `translate(-50%,-50%) scale(${k})`;
  }
  function fitSlide(sec) {
    if (!sec || sec.classList.contains("pz-title")) return;
    const kids = [...sec.children].filter(e => !e.matches(".pz-foot,.pz-kick,.pz-bg"));
    const foot = sec.querySelector(".pz-foot");
    const over = () => { const f = foot.getBoundingClientRect().top - 6; let m = 0; kids.forEach(k => k.querySelectorAll("*").forEach(e => { if (e.closest(".pz-vis svg")) return; const b = e.getBoundingClientRect().bottom; if (b > m) m = b; })); kids.forEach(k => { const b = k.getBoundingClientRect().bottom; if (b > m) m = b; }); return m > f; };
    let z = 1;
    while (over() && z > 0.56) { z -= 0.04; kids.forEach(e => e.style.zoom = z); }
  }
  function frags() { return [...S.root.querySelectorAll(".pz-stage .pz-f")]; }
  function show(i, anim = true, allIn = false) {
    const sl = S.slides[i]; S.i = i;
    const st = S.root.querySelector(".pz-stage");
    st.innerHTML = `<section class="pz-s ${sl.cls}${anim ? " enter" : ""}">${sl.html}<footer class="pz-foot"><span>${esc(S.L.title)}</span><span>${i + 1} / ${S.slides.length}</span></footer></section>`;
    try { window.V.hydrate(st); } catch (e) {}
    fitSlide(st.querySelector('.pz-s'));
    S.frag = 0;
    if (allIn) frags().forEach(reveal);
    S.root.querySelector(".pz-no").textContent = `${i + 1} / ${S.slides.length}`;
    S.root.querySelector(".pz-prog i").style.width = ((i + 1) / S.slides.length * 100) + "%";
    try { const p = JSON.parse(localStorage.getItem("hx_pz_pos") || "{}"); p[S.id] = i; localStorage.setItem("hx_pz_pos", JSON.stringify(p)); } catch (e) {}
    sync();
  }
  function reveal(f) {
    if (f.classList.contains("in")) return;
    f.classList.add("in");
    if (f.dataset.place != null) { const bin = S.root.querySelector(`.pz-bk[data-b="${f.dataset.place}"] .pz-bin`); if (bin) bin.appendChild(f); }
    if (f.hasAttribute("data-mcq")) f.closest(".pz-s").classList.add("shown");
    S.frag = frags().filter(x => x.classList.contains("in")).length;
  }
  function next() {
    if (!S) return;
    const fs = frags().filter(x => !x.classList.contains("in"));
    if (fs.length) { reveal(fs[0]); sync(); return; }
    if (S.i < S.slides.length - 1) show(S.i + 1);
  }
  function prev() { if (!S) return; if (S.i > 0) show(S.i - 1, true, true); }
  function blank(on) { const b = S.root.querySelector(".pz-blank"); b.hidden = on == null ? !b.hidden : !on; }
  function toast(h) { const o = document.createElement("div"); o.className = "pz-toast"; o.innerHTML = h; S.root.appendChild(o); setTimeout(() => o.classList.add("go"), 6000); setTimeout(() => o.remove(), 6800); }

  /* ---------- timer ---------- */
  function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.0001, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.25, a.currentTime + t + .02); g.gain.exponentialRampToValueAtTime(.0001, a.currentTime + t + .3); o.start(a.currentTime + t); o.stop(a.currentTime + t + .32); }); } catch (e) {} }
  function startTimer(min) {
    clearInterval(S.timer);
    const c = S.root.querySelector(".pz-clock"); const end = Date.now() + min * 60000; c.hidden = false; c.classList.remove("done");
    const tick = () => { const ms = Math.max(0, end - Date.now()), s = Math.ceil(ms / 1000);
      c.innerHTML = `<b>${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}</b><button data-c="tstop" aria-label="Stop timer">✕</button><i style="width:${ms / (min * 600)}%"></i>`;
      if (ms <= 0) { clearInterval(S.timer); c.classList.add("done"); c.querySelector("b").textContent = "Time's up"; beep(); } sync(); };
    tick(); S.timer = setInterval(tick, 250); closeOver();
  }
  function timerMenu() { over(`<h3>Timer</h3><div class="pz-tm">${[1, 2, 3, 5, 8, 10, 15].map(m => `<button data-timer="${m}">${m}<small>min</small></button>`).join("")}</div>`); }

  /* ---------- name picker ---------- */
  async function names() {
    if (S.names && S.names.length) return S.names;
    const year = S.L.book === "ussr" || S.L.book === "germany" ? "y10" : "y11";
    let list = [];
    try { const u = window.Store.user && window.Store.user(); if (u && u.role === "teacher") list = (await window.Store.students()).filter(s => s.year === year).map(s => s.name); } catch (e) {}
    if (!list.length) try { list = JSON.parse(localStorage.getItem("hx_pz_names_" + year) || "[]"); } catch (e) {}
    S.year = year; S.names = list; return list;
  }
  async function pick() {
    const list = await names();
    if (!list.length) { over(`<h3>Pick a name</h3><p>Your class list is empty on this device. Type or paste the class names, one per line:</p><textarea class="pz-names" rows="8" placeholder="Aram&#10;Dilan&#10;Sara"></textarea><button class="pz-go" data-c="savenames">Save and pick</button>`); return; }
    const key = "hx_pz_used_" + S.year; let used = [];
    try { used = JSON.parse(sessionStorage.getItem(key) || "[]"); } catch (e) {}
    let pool = list.filter(n => !used.includes(n)); if (!pool.length) { used = []; pool = list.slice(); }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    used.push(chosen); try { sessionStorage.setItem(key, JSON.stringify(used)); } catch (e) {}
    over(`<div class="pz-pickname"><span class="pz-spin"></span></div><p class="pz-left">${pool.length - 1} left before names repeat</p><div class="pz-pickbtns"><button class="pz-go" data-c="pick">Pick again</button><button data-c="editnames">Edit names</button></div>`);
    const sp = S.root.querySelector(".pz-spin"); let n = 0; const steps = 16;
    const roll = () => { sp.textContent = n < steps ? list[Math.floor(Math.random() * list.length)] : chosen; if (n++ < steps) setTimeout(roll, 30 + n * 5); else sp.classList.add("final"); };
    roll();
  }
  function over(h) { const o = S.root.querySelector(".pz-over"); o.innerHTML = `<div class="pz-panel"><button class="pz-x" data-c="close" aria-label="Close">✕</button>${h}</div>`; o.hidden = false; }
  function closeOver() { const o = S.root.querySelector(".pz-over"); o.hidden = true; o.innerHTML = ""; }
  function grid() {
    over(`<h3>All slides</h3><div class="pz-map">${S.slides.map((s, i) => `<button data-go="${i}" class="${i === S.i ? "on" : ""}"><b>${i + 1}</b>${esc(s.t)}</button>`).join("")}</div>`);
  }

  /* ---------- presenter view (second window on the teacher's laptop) ---------- */
  function notes() {
    const w = window.open("", "hx-presenter", "popup,width=1100,height=720");
    if (!w) { toast("Allow pop-ups for this site to open the presenter view."); return; }
    S.win = w;
    w.document.title = "Presenter view · " + S.L.title;
    w.document.body.innerHTML = `<style>
      body{margin:0;font:17px/1.5 "Public Sans",system-ui,sans-serif;background:#16120d;color:#efe8db;display:grid;grid-template-columns:1.4fr 1fr;grid-template-rows:auto 1fr auto;height:100vh}
      header{grid-column:1/3;display:flex;gap:18px;align-items:center;padding:14px 22px;border-bottom:1px solid #3a3128}
      header b{font:600 20px Georgia,serif}.el{margin-left:auto;font-variant-numeric:tabular-nums;color:#c9b99a}
      .now{padding:22px 26px;overflow:auto}.now h2{font:600 30px/1.15 Georgia,serif;margin:.1em 0 .5em}.k{font:700 12px/1 system-ui;letter-spacing:.14em;text-transform:uppercase;color:#d9a441}
      .nt{font-size:21px;line-height:1.55;color:#f6efe2;white-space:pre-wrap}.fr{margin-top:16px;color:#c9b99a}
      aside{border-left:1px solid #3a3128;padding:22px 24px;overflow:auto}aside h3{font:600 20px Georgia,serif;margin:.2em 0 .6em;color:#efe8db}aside ol{padding-left:22px;color:#a99a82}aside li.on{color:#fff;font-weight:700}
      footer{grid-column:1/3;display:flex;gap:10px;padding:14px 22px;border-top:1px solid #3a3128}
      button{font:600 16px system-ui;background:#2a231c;color:#efe8db;border:1px solid #4a3f33;border-radius:6px;padding:12px 20px;cursor:pointer}button.p{background:#efe8db;color:#16120d;border-color:#efe8db}
      .tm{font-variant-numeric:tabular-nums;color:#d9a441;font-weight:700}</style>
      <header><b></b><span class="tm"></span><span class="el"></span></header>
      <div class="now"><div class="k">Now showing</div><h2></h2><div class="nt"></div><div class="fr"></div></div>
      <aside><div class="k">Next</div><h3 class="nx"></h3><ol class="ls"></ol></aside>
      <footer><button data-c="prev">‹ Back</button><button class="p" data-c="next">Next ›</button><button data-c="blank">Blank screen</button><button data-c="timer3">3-min timer</button><button data-c="pick">Pick a name</button></footer>`;
    w.document.addEventListener("click", e => { const b = e.target.closest("[data-c]"); if (!b) return; const c = b.dataset.c;
      if (c === "next") next(); else if (c === "prev") prev(); else if (c === "blank") blank(); else if (c === "timer3") startTimer(3); else if (c === "pick") pick(); });
    w.document.addEventListener("keydown", key, true);
    sync();
  }
  function sync() {
    if (!S || !S.win || S.win.closed) return;
    const d = S.win.document, sl = S.slides[S.i], nx = S.slides[S.i + 1];
    const q = s => d.querySelector(s); if (!q("h2")) return;
    q("header b").textContent = S.L.title; q(".now h2").textContent = `${S.i + 1}. ${sl.t}`;
    q(".nt").textContent = sl.notes || "No notes for this slide.";
    const fs = frags(), shown = fs.filter(x => x.classList.contains("in")).length;
    q(".fr").textContent = fs.length ? `Revealed ${shown} of ${fs.length}. Press Next to reveal ${shown < fs.length ? "the next item" : "the next slide"}.` : "";
    q(".nx").textContent = nx ? nx.t : "End of lesson";
    q(".ls").innerHTML = S.slides.map((s, i) => `<li class="${i === S.i ? "on" : ""}">${esc(s.t)}</li>`).join("");
    const m = Math.floor((Date.now() - S.t0) / 60000); q(".el").textContent = `${m} min into the lesson`;
    const c = S.root.querySelector(".pz-clock"); q(".tm").textContent = c.hidden ? "" : "Timer " + (c.querySelector("b") || {}).textContent;
  }

  /* ---------- input ---------- */
  function key(e) {
    if (!S) return;
    if (e.target && /TEXTAREA|INPUT/.test(e.target.tagName)) return;
    const k = e.key; let done = true;
    if (["ArrowRight", "PageDown", " ", "Enter", "ArrowDown"].includes(k)) { if (!S.root.querySelector(".pz-over").hidden) closeOver(); next(); }
    else if (["ArrowLeft", "PageUp", "Backspace", "ArrowUp"].includes(k)) prev();
    else if (k === "b" || k === "B" || k === "." || k === "w" || k === "W") blank();
    else if (k === "f" || k === "F") full();
    else if (k === "g" || k === "G") grid();
    else if (k === "t" || k === "T") timerMenu();
    else if (k === "n" || k === "N") pick();
    else if (k === "p" || k === "P") notes();
    else if (k === "Home") show(0); else if (k === "End") show(S.slides.length - 1, true, true);
    else if (k === "Escape") { const z = S.root.querySelector(".pz-zoom"); if (!z.hidden) z.hidden = true; else if (!S.root.querySelector(".pz-over").hidden) closeOver(); else if (!S.root.querySelector(".pz-blank").hidden) blank(false); else close(); }
    else done = false;
    if (done) { e.preventDefault(); e.stopPropagation(); }
  }
  function full() { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); } catch (e) {} }
  async function click(e) {
    const t = e.target;
    const c = t.closest("[data-c]"), tm = t.closest("[data-timer]"), go = t.closest("[data-go]");
    if (tm) { startTimer(+tm.dataset.timer); return; }
    if (go) { closeOver(); show(+go.dataset.go); return; }
    if (t.closest("[data-pick]")) { pick(); return; }
    if (t.closest("[data-gl]")) { t.closest(".pz-s").classList.toggle("gl"); return; }
    const term = t.closest(".pz-term"); if (term) { term.classList.toggle("open"); return; }
    const opt = t.closest(".pz-opt"); if (opt) { opt.parentElement.querySelectorAll(".pz-opt").forEach(o => o.classList.toggle("sel", o === opt)); return; }
    const z = t.closest("[data-zoom]"); if (z) { const zz = S.root.querySelector(".pz-zoom"); zz.querySelector("img").src = z.src; zz.hidden = false; return; }
    if (t.closest(".pz-zoom")) { S.root.querySelector(".pz-zoom").hidden = true; return; }
    if (t.closest(".pz-blank")) { blank(false); return; }
    if (!c) { if (t === S.root.querySelector(".pz-over")) closeOver(); return; }
    const a = c.dataset.c;
    if (a === "next") next(); else if (a === "prev") prev(); else if (a === "exit") close(); else if (a === "blank") blank();
    else if (a === "grid") grid(); else if (a === "timer") timerMenu(); else if (a === "pick") pick(); else if (a === "notes") notes(); else if (a === "full") full();
    else if (a === "close") closeOver(); else if (a === "restart") { show(0); c.closest(".pz-toast").remove(); }
    else if (a === "tstop") { clearInterval(S.timer); S.root.querySelector(".pz-clock").hidden = true; sync(); }
    else if (a === "savenames" || a === "editnames") {
      const year = S.year || (S.L.book === "ussr" || S.L.book === "germany" ? "y10" : "y11");
      if (a === "editnames") { over(`<h3>Class names</h3><textarea class="pz-names" rows="10">${esc((S.names || []).join("\n"))}</textarea><button class="pz-go" data-c="savenames">Save and pick</button>`); return; }
      const list = S.root.querySelector(".pz-names").value.split(/\n|,/).map(x => x.trim()).filter(Boolean);
      try { localStorage.setItem("hx_pz_names_" + year, JSON.stringify(list)); } catch (e) {}
      S.names = list; S.year = year; if (list.length) pick(); else closeOver();
    }
  }
  setInterval(() => sync(), 20000);
  window.Present = { open, close, build, go: i => S && show(i, false, true) };
})();
