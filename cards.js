/* Flashcards with spaced repetition (Leitner boxes).
   Key terms, key dates and key people from the student's own books. Cards you know come back
   less often (1, 3, 7, 16, then 35 days); cards you miss come back the same day. */
(function () {
  const { esc, inline } = window.V;
  const C = window.COURSE;
  const KEY = "cards";
  const GAP = [0, 1, 3, 7, 16, 35];      // days until a card is due again, by box
  const NEW_PER_DAY = 15, SESSION = 20;
  const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const strip = s => (s || "").replace(/<[^>]+>/g, "").replace(/\*\*/g, "").trim();

  function deck(bookIds) {
    const seen = new Set(), out = [];
    const add = (bid, kind, front, back, where) => {
      const f = strip(front), k = kind + ":" + f.toLowerCase(); if (!f || !back || seen.has(k)) return; seen.add(k);
      out.push({ id: hash(bid + k), bid, kind, front, back, where });
    };
    for (const bid of bookIds) {
      const ls = window.Views.bookLessons(bid);
      for (const L of ls) for (const t of L.terms || []) add(bid, "term", t[0], t[1], `Lesson ${L.ch}.${L.n}`);
      for (const ch of (C.books[bid].chapters || [])) {
        const K = window.CHAPTERS[bid + "-" + ch.n]; if (!K) continue;
        for (const d of K.dates || []) add(bid, "date", d[1], d[0], `Chapter ${ch.n}`);
        for (const p of K.people || []) add(bid, "person", p[0], p[1], `Chapter ${ch.n}`);
      }
    }
    return out;
  }
  const state = () => { const s = window.Store.item(KEY); return { s: s.s || {}, nd: s.nd || 0, day: s.day || 0 }; };

  let ui = { book: "all", queue: [], i: 0, flipped: false, right: 0, wrong: 0, started: false };

  function stats(cards, st) {
    const d = today(); let due = 0, learned = 0, fresh = 0;
    for (const c of cards) { const r = st.s[c.id]; if (!r) fresh++; else { if (r[1] <= d) due++; if (r[0] >= 3) learned++; } }
    return { due, learned, fresh, total: cards.length };
  }
  function buildQueue(cards, st) {
    const d = today(), newToday = st.day === d ? st.nd : 0;
    const due = cards.filter(c => st.s[c.id] && st.s[c.id][1] <= d).sort((a, b) => st.s[a.id][0] - st.s[b.id][0]);
    const fresh = cards.filter(c => !st.s[c.id]).slice(0, Math.max(0, NEW_PER_DAY - newToday));
    const q = due.concat(fresh).slice(0, SESSION);
    for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
    return q;
  }
  const label = k => k === "term" ? "Key term" : k === "date" ? "When did this happen?" : "Who was this?";

  function view(app) {
    document.body.dataset.book = "";
    const u = window.Store.user(), isT = window.Store.isTeacher();
    const y = C.years.find(z => z.id === u.year) || C.years[0];
    const books = ui.book === "all" ? y.books : [ui.book];
    const cards = deck(books), st = state(), S = stats(cards, st);
    app.innerHTML = window.Views.topbar([[y.name, "#" + y.id], ["Flashcards"]]) + `<main>
      <section class="fch"><div class="wrap">
        <div class="pgh-kick">${esc(y.name)}<span></span>Remember it for the exam</div>
        <h1>Flash<em>cards</em></h1>
        <p>Key terms, dates and people from your books. Cards you know come back less often; cards you miss come back soon, so you spend your time on what you don't know yet.</p>
        <div class="fc-tabs" role="tablist">${["all"].concat(y.books).map(b => `<button role="tab" aria-selected="${ui.book === b}" data-fcbook="${esc(b)}">${b === "all" ? "Both books" : esc(C.books[b].short)}</button>`).join("")}</div>
      </div></section>
      <section class="band"><div class="wrap fc-wrap" id="fcbox"></div></section></main>` + window.Views.foot();
    const box = app.querySelector("#fcbox");
    const start = () => { ui.queue = buildQueue(cards, state()); ui.i = 0; ui.flipped = false; ui.right = ui.wrong = 0; ui.started = true; draw(); box.scrollIntoView({ behavior: "smooth", block: "start" }); };
    const home = () => {
      const s = stats(cards, state());
      box.innerHTML = `<div class="fc-stats"><div><b>${s.due}</b><span>due today</span></div><div><b>${Math.min(s.fresh, NEW_PER_DAY)}</b><span>new today</span></div><div><b>${s.learned}</b><span>learned</span></div><div><b>${s.total}</b><span>cards in total</span></div></div>
        <div class="fc-barwrap"><div class="yc-bar"><i style="width:${s.total ? Math.round(s.learned / s.total * 100) : 0}%"></i></div><small>${s.total ? Math.round(s.learned / s.total * 100) : 0}% learned</small></div>
        ${s.due + Math.min(s.fresh, NEW_PER_DAY) ? `<button class="hbtn fc-go" data-fcstart>Start today's cards <span>→</span></button>` : `<div class="fb good"><b>All done for today.</b> Come back tomorrow: your next cards will be ready.</div>`}
        <p class="small muted fc-tip">About 5 minutes a day is enough. Tap a card to turn it over, then say honestly whether you knew it.</p>`;
    };
    function draw() {
      if (!ui.started) return home();
      const c = ui.queue[ui.i];
      if (!c) {
        box.innerHTML = `<div class="fc-done"><h2>Session complete</h2><p>You knew <b>${ui.right}</b> and are still learning <b>${ui.wrong}</b>. The ones you missed will come back soon.</p>
          <div class="fc-actions"><button class="hbtn" data-fcstart>More cards <span>→</span></button><button class="hbtn ghost" data-fchome>Back to overview</button></div></div>`;
        return;
      }
      box.innerHTML = `<div class="fc-count">${ui.i + 1} of ${ui.queue.length}<span class="fc-prog"><i style="width:${Math.round(ui.i / ui.queue.length * 100)}%"></i></span></div>
        <button class="fc-card${ui.flipped ? " on" : ""}" data-fcflip aria-live="polite">
          <span class="fc-face fc-front"><small>${esc(label(c.kind))} · ${esc(C.books[c.bid].short)}</small><b>${c.kind === "date" ? inline(c.front) : inline(c.front)}</b><em>Tap to turn over</em></span>
          <span class="fc-face fc-back"><small>${esc(c.where)}</small><b class="${c.kind === "date" ? "fc-date" : ""}">${inline(c.back)}</b><em>${c.kind === "date" ? inline(c.front) : inline(c.front)}</em></span>
        </button>
        <div class="fc-rate"${ui.flipped ? "" : " hidden"}><button class="fc-no" data-fcrate="0">Still learning</button><button class="fc-yes" data-fcrate="1">I knew it</button></div>
        <button class="fc-quit" data-fchome>Stop for now</button>`;
    }
    function rate(ok) {
      const c = ui.queue[ui.i], st = state(), d = today(), cur = st.s[c.id];
      const box_ = ok ? Math.min((cur ? cur[0] : 0) + 1, GAP.length - 1) : 1;
      const s2 = Object.assign({}, st.s, { [c.id]: [box_, d + (ok ? GAP[box_] : 0)] });
      const nd = !cur ? (st.day === d ? st.nd + 1 : 1) : (st.day === d ? st.nd : 0);
      window.Store.save(KEY, { s: s2, nd, day: d });
      if (ok) ui.right++; else { ui.wrong++; ui.queue.push(c); }   // missed cards come back in this session
      ui.i++; ui.flipped = false; draw();
    }
    app.onclick = e => {
      const tb = e.target.closest("[data-fcbook]"); if (tb) { ui.book = tb.dataset.fcbook; ui.started = false; view(app); return; }
      if (e.target.closest("[data-fcstart]")) { start(); return; }
      if (e.target.closest("[data-fchome]")) { ui.started = false; draw(); return; }
      if (e.target.closest("[data-fcflip]")) { ui.flipped = !ui.flipped; draw(); return; }
      const r = e.target.closest("[data-fcrate]"); if (r) rate(r.dataset.fcrate === "1");
    };
    document.onkeydown = e => {
      if (!ui.started || !ui.queue[ui.i]) return;
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); ui.flipped = !ui.flipped; draw(); }
      else if (ui.flipped && (e.key === "1" || e.key === "ArrowLeft")) rate(false);
      else if (ui.flipped && (e.key === "2" || e.key === "ArrowRight")) rate(true);
    };
    draw();
  }
  window.Cards = { view, deck };
})();
