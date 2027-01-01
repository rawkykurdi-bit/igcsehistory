/* Search, Ask-a-question helper and "Why it matters today".
   Everything runs in the browser from the lesson data: no AI, no outside service. */
(function () {
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = s => String(s || "").replace(/\*\*|__|\[\[|\]\]|\{\{[^}]*\}\}/g, "").replace(/<[^>]+>/g, " ");
  const C = () => window.COURSE;

  /* ---------- text tools ---------- */
  const STOP = new Set("a an the of to in on at for and or but is are was were be been being do does did what which who whom whose why how when where there this that these those it its as by with from into about than then so if not no can could should would will shall may might must i me my we our you your he she they them his her their us also just very much many more most some any all each every one two was has have had get got make made up out over after before during between".split(" "));
  const QWORDS = new Set(["why", "how", "who", "when", "where", "what"]);
  const SYN = { america: "usa", american: "usa", americans: "usa", us: "usa", united: "usa", russia: "ussr", russian: "ussr", soviets: "ussr", soviet: "ussr", communist: "communism", communists: "communism", nazis: "nazi", hitlers: "hitler", stalins: "stalin", germans: "german", germany: "german", ww1: "war", ww2: "war", jews: "jew", jewish: "jew", kulaks: "kulak", farms: "farm", farmers: "farm", farming: "farm", peasants: "peasant", workers: "worker", women: "woman", reparation: "reparations", un: "nations", league: "league", aaland: "aland", åland: "aland", fuhrer: "fuhrer", führer: "fuhrer" };
  function norm(s) { return strip(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim(); }
  function stem(w) {
    if (SYN[w]) return SYN[w];
    if (w.length > 6 && w.endsWith("ian")) return w.slice(0, -1);
    if (w.length > 5 && w.endsWith("ies")) return w.slice(0, -3) + "y";
    if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if (w.length > 4 && w.endsWith("ed") && !w.endsWith("eed")) return w.slice(0, -2);
    if (w.length > 4 && w.endsWith("es") && /(ss|x|ch|sh)es$/.test(w)) return w.slice(0, -2);
    if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") && !w.endsWith("us") && !w.endsWith("is")) return w.slice(0, -1);
    return w;
  }
  const toks = s => norm(s).split(" ").filter(w => w && !STOP.has(w)).map(stem);
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < best) best = cur[j]; }
      if (best > max) return max + 1; prev = cur;
    }
    return prev[b.length];
  }

  /* ---------- a small ranked index ---------- */
  function Index(docs, fields) {
    const df = {}, vocab = new Set();
    docs.forEach(d => {
      d._t = {}; const seen = new Set();
      fields.forEach(([f, w]) => { const t = toks(d[f] || ""); d._t[f] = new Set(t); t.forEach(x => { vocab.add(x); seen.add(x); }); });
      seen.forEach(x => { df[x] = (df[x] || 0) + 1; });
    });
    const N = docs.length, idf = t => Math.log(1 + N / (1 + (df[t] || 0)));
    const V = [...vocab];
    function expand(t) { // exact, prefix, then close spellings
      if (df[t]) return [[t, 1]];
      const out = [];
      if (t.length >= 3) V.forEach(v => { if (v.startsWith(t) && v.length - t.length <= 6) out.push([v, 0.85]); });
      if (!out.length && t.length >= 4) { const max = t.length >= 8 ? 2 : 1; V.forEach(v => { if (v[0] === t[0] || t.length >= 7) { const d = lev(t, v, max); if (d <= max) out.push([v, d === 1 ? 0.8 : 0.6]); } }); }
      return out.sort((a, b) => b[1] - a[1]).slice(0, 4);
    }
    function query(q) {
      const qt = [...new Set(toks(q))]; if (!qt.length) return { res: [], full: 0 };
      const ex = qt.map(t => ({ t, list: expand(t) }));
      const full = ex.reduce((s, e) => s + (e.list.length ? idf(e.list[0][0]) : 2.5), 0);
      const res = [];
      docs.forEach(d => {
        let s = 0, hit = 0;
        ex.forEach(({ list }) => {
          let best = 0;
          list.forEach(([v, m]) => fields.forEach(([f, w]) => { if (d._t[f].has(v)) { const sc = idf(v) * m * w; if (sc > best) best = sc; } }));
          if (best > 0) { s += best; hit += list.length ? idf(list[0][0]) : 0; }
        });
        const cov = full ? hit / full : 0;
        if (s > 0) res.push({ d, s: s * (0.25 + 0.75 * cov * cov), cov });
      });
      res.sort((a, b) => b.s - a.s);
      return { res, full, qt };
    }
    return { query, docs };
  }

  /* ---------- building the data ---------- */
  let SI = null, AI = null;
  const lessonLabel = L => `Lesson ${L.ch}.${L.n} · ${(C().books[L.book] || {}).short || L.book}`;
  function lessons() { if (window.applyDeep) window.applyDeep(); return Object.values(window.LESSONS).sort((a, b) => a.book.localeCompare(b.book) || a.ch - b.ch || a.n - b.n); }
  function buildSearch() {
    const docs = [];
    lessons().forEach(L => {
      const body = (L.learn || []).map(s => (s.h || "") + " " + [].concat(s.p || []).join(" ")).join(" ");
      docs.push({ kind: "lesson", id: L.id, title: L.title, sub: lessonLabel(L), eq: L.eq, obj: (L.objectives || []).join(" "), terms: (L.terms || []).map(t => t[0]).join(" "), heads: (L.learn || []).map(s => s.h).join(" "), body, href: "#" + L.id, book: L.book });
      (L.learn || []).forEach(s => { if (s.h) docs.push({ kind: "section", id: L.id, title: s.h, sub: "In " + lessonLabel(L) + ": " + L.title, body: [].concat(s.p || []).join(" "), href: "#" + L.id, stage: "learn", h: s.h, book: L.book }); });
      (L.terms || []).forEach(([t, d]) => docs.push({ kind: "term", id: L.id, title: t, def: d, sub: lessonLabel(L), body: d, href: "#" + L.id, book: L.book }));
    });
    Object.values(window.TESTS || {}).forEach(T => docs.push({ kind: "test", id: T.id, title: T.title || "Test", sub: ((C().books[T.book] || {}).short || "") + (T.ch ? " · Chapter " + T.ch + " test" : " · Test"), body: "test quiz exam " + (T.title || ""), href: "#" + T.id, book: T.book }));
    // drop duplicate key terms (same word, same lesson)
    const seen = new Set();
    const out = docs.filter(d => { if (d.kind !== "term") return true; const k = norm(d.title) + d.id; if (seen.has(k)) return false; seen.add(k); return true; });
    SI = Index(out, [["title", 5], ["eq", 2], ["obj", 1.6], ["terms", 2.2], ["heads", 1.4], ["def", 1.2], ["body", 0.55]]);
  }
  function buildAsk() {
    const docs = [];
    const QA = window.QA || {};
    lessons().forEach(L => {
      (QA[L.id] || []).forEach(([q, a]) => docs.push({ q, a, id: L.id, lt: L.title + " " + L.eq, src: "core" }));
      (L.terms || []).forEach(([t, d]) => docs.push({ q: `What was ${t}? What does ${t} mean?`, show: `What does “${t}” mean?`, a: d, id: L.id, lt: L.title, src: "term" }));
      (L.check || []).forEach(c => { if (!c || !c.o) return; const ans = c.o[c.a]; if (!ans) return; docs.push({ q: c.q.replace(/\s*\(from Lesson[^)]*\)/, ""), a: ans.replace(/\.$/, "") + "." + (c.why ? " " + c.why : ""), id: L.id, lt: L.title, src: "check" }); });
    });
    const A = window.A || {}, LV = A.LEVELS || {}, AD = A.ADVICE || {};
    const NAMES = { a: ["part (a) extract 'what impression' question", "impression extract question part a"], b: ["part (b) 'explain two' question", "explain two effects causes reasons part b"], c: ["part (c) 'how far do you agree' question", "how far do you agree essay part c judgement"], feat: ["'describe two features' question", "describe two features part a"], src: ["source comparison question", "compare sources how far does source a support source b"], int: ["interpretation question (Extract C)", "interpretation extract c how far agree"], chg: ["'how far did it change' question", "change continuity how far did change"] };
    Object.keys(NAMES).forEach(k => {
      const [nm, kw] = NAMES[k];
      if (AD[k]) docs.push({ q: `How do I answer a ${nm}? ${kw} exam technique tips structure`, show: `How do I answer a ${nm}?`, a: AD[k].join(" "), id: null, lt: "exam technique", src: "study" });
      if (LV[k]) docs.push({ q: `How is a ${nm} marked? How many marks? mark scheme levels ${kw}`, show: `How is a ${nm} marked?`, a: `It is worth ${LV[k].marks} marks. ` + LV[k].rows.map(r => `${r[0]} (${r[1]}): ${r[2]}`).join(" "), id: null, lt: "exam mark scheme", src: "study" });
    });
    [["How should I revise for history? revision tips remember", "Little and often beats cramming. Use each lesson's Check quiz and the chapter Knowledge Organisers, then test yourself without looking. Practise exam questions with the timings shown, mark them with the mark scheme, and go back to lessons where you scored lowest."],
     ["How do I use a source or extract in my answer? provenance quote", "Say what the source says, quote short phrases to prove it, then think about who wrote it, when and why (its provenance) and how that affects what it says. Always link back to the question."],
     ["How do I write a good judgement or conclusion? judgement conclusion how far", "Answer the question directly ('to a large extent', 'partly', 'not really'), say which factor mattered most and explain why, using a clear reason (criteria) such as which factor caused the others or had the longest-lasting effect."],
     ["What does PEEL mean? paragraph structure point evidence explain link", "Point, Evidence, Explain, Link. Make a clear point, back it up with specific evidence (names, dates, numbers), explain how it answers the question, and link back to the question."],
     ["How do I use this website? help steps lesson progress", "Each lesson has six steps: Think, Learn, Do, Check, Exam practice and Reflect. Your work saves automatically. Use Search to find any lesson or key term, and Ask to get answers to your questions. Your teacher can see your progress and answers."],
     ["What if my question isn't answered here? ask teacher", "Use the 'Ask my teacher' button. Your question goes to your teacher's dashboard, and the reply will appear here and on your progress page."]
    ].forEach(([q, a]) => docs.push({ q, show: q.split("?")[0] + "?", a, id: null, lt: "study help", src: "study" }));
    AI = Index(docs, [["q", 3], ["a", 0.9], ["lt", 0.6]]);
  }
  const ensure = () => { if (!SI) buildSearch(); if (!AI) buildAsk(); };

  /* ---------- overlay UI ---------- */
  const ICON = {
    search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    ask: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v8a2.5 2.5 0 01-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 014 13.5z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.8 8.2a2.3 2.3 0 114 1.6c-.6.5-1.4.9-1.4 1.9M12.4 13.6v.1" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`
  };
  let ov = null, mode = "search", sel = 0, items = [];
  function curLesson() { const h = (location.hash || "").slice(1); return window.LESSONS && window.LESSONS[h] ? h : null; }
  function open(m, q) {
    ensure(); mode = m;
    if (!ov) {
      ov = document.createElement("div"); ov.className = "hx-ov"; ov.hidden = true;
      ov.innerHTML = `<div class="hx-scrim" data-x></div><div class="hx-panel" role="dialog" aria-modal="true"><div class="hx-tabs" role="tablist"><button data-m="search" role="tab">${ICON.search}Search</button><button data-m="ask" role="tab">${ICON.ask}Ask a question</button><span class="sp"></span><button class="hx-close" data-x aria-label="Close">Esc</button></div>
        <div class="hx-field">${ICON.search}<input id="hx-q" autocomplete="off" spellcheck="false"></div><div class="hx-body" id="hx-body" aria-live="polite"></div></div>`;
      document.body.appendChild(ov);
      ov.addEventListener("click", e => {
        if (e.target.closest("[data-x]")) return close();
        const t = e.target.closest("[data-m]"); if (t) return open(t.dataset.m, ov.querySelector("#hx-q").value);
        const r = e.target.closest("[data-go]"); if (r) return go(items[+r.dataset.go]);
        const s = e.target.closest("[data-sug]"); if (s) { const i = ov.querySelector("#hx-q"); i.value = s.dataset.sug; render(); return; }
        if (e.target.closest("[data-askteacher]")) return askTeacher();
      });
    }
    ov.querySelectorAll("[data-m]").forEach(b => { b.classList.toggle("on", b.dataset.m === mode); b.setAttribute("aria-selected", b.dataset.m === mode); });
    ov.querySelector(".hx-field").innerHTML = (mode === "ask" ? ICON.ask : ICON.search) + `<input id="hx-q" autocomplete="off" spellcheck="false">`;
    const inp = ov.querySelector("#hx-q");
    inp.placeholder = mode === "ask" ? "Type your question… e.g. Why did Stalin win the power struggle?" : "Search lessons, people, key terms…";
    inp.setAttribute("aria-label", mode === "ask" ? "Ask a question" : "Search");
    inp.addEventListener("input", () => { sel = 0; clearTimeout(inp._t); inp._t = setTimeout(render, mode === "ask" ? 160 : 60); });
    inp.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      if (mode === "search" && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); sel = Math.max(0, Math.min(items.length - 1, sel + (e.key === "ArrowDown" ? 1 : -1))); hl(); }
      if (e.key === "Enter") { e.preventDefault(); if (mode === "search" && items[sel]) go(items[sel]); else render(true); }
    });
    if (q != null) inp.value = q;
    ov.hidden = false; document.body.classList.add("hx-lock");
    setTimeout(() => inp.focus(), 20); render();
  }
  function close() { if (ov) ov.hidden = true; document.body.classList.remove("hx-lock"); }
  function hl() { ov.querySelectorAll(".hx-r").forEach((r, i) => r.classList.toggle("on", i === sel)); const on = ov.querySelector(".hx-r.on"); if (on) on.scrollIntoView({ block: "nearest" }); }
  function go(it) {
    if (!it) return; close();
    if (it.stage) { try { sessionStorage.setItem("hx_jump", JSON.stringify({ id: it.id, stage: it.stage, h: it.h || "" })); } catch (e) {} if (window.Store && window.Store.save && window.LESSONS[it.id]) window.Store.cache && (window.Store.cache[it.id] = Object.assign({}, window.Store.cache[it.id], { stage: it.stage })); }
    if (location.hash === it.href) window.App.route(); else location.hash = it.href;
  }
  const mark = (txt, qt) => { let h = esc(txt); (qt || []).filter(t => t.length > 2).forEach(t => { h = h.replace(new RegExp("\\b(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "[a-z]*)", "gi"), "<mark>$1</mark>"); }); return h; };
  const snippet = (body, qt) => { const b = strip(body).replace(/\s+/g, " "); const lo = b.toLowerCase(); let i = -1; (qt || []).some(t => (i = lo.indexOf(t.slice(0, Math.max(4, t.length - 1)))) >= 0); if (i < 0) return b.slice(0, 120) + (b.length > 120 ? "…" : ""); const s = Math.max(0, i - 50); return (s ? "…" : "") + b.slice(s, s + 150) + (b.length > s + 150 ? "…" : ""); };

  function renderSearch(q) {
    const body = ov.querySelector("#hx-body");
    if (!q.trim()) { items = []; body.innerHTML = `<div class="hx-empty"><p>Find any lesson, section, person, place or key term across all four books.</p><div class="hx-sugs">${["Enabling Act", "Stakhanov", "hyperinflation", "Dust Bowl", "veto", "collectivisation", "Sacco and Vanzetti", "Abyssinia"].map(s => `<button data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div><p class="small muted">Tip: press <kbd>/</kbd> anywhere to search.</p></div>`; return; }
    const { res, qt, full } = SI.query(q);
    const cur = curLesson(), book = cur ? window.LESSONS[cur].book : null;
    res.forEach(r => { if (book && r.d.book === book) r.s *= 1.08; });
    res.sort((a, b) => b.s - a.s);
    const best = res.length ? res[0].s : 0, keep = res.filter(r => r.s >= Math.max(best * 0.3, full * 0.35));
    const groups = [["lesson", "Lessons", 6], ["term", "Key terms", 5], ["section", "In the lessons", 5], ["test", "Tests", 3]];
    items = []; let html = "";
    groups.forEach(([k, label, n]) => {
      const g = keep.filter(r => r.d.kind === k).slice(0, n); if (!g.length) return;
      html += `<div class="hx-g"><h5>${label}</h5>` + g.map(({ d }) => { const i = items.push(d) - 1;
        const extra = d.kind === "term" ? `<span class="hx-def">${esc(d.def)}</span>` : d.kind === "section" ? `<span class="hx-snip">${mark(snippet(d.body, qt), qt)}</span>` : d.kind === "lesson" ? `<span class="hx-snip">${esc(d.eq || "")}</span>` : "";
        return `<button class="hx-r hx-${d.kind}" data-go="${i}"><span class="hx-t">${mark(d.title, qt)}</span>${extra}<span class="hx-sub">${esc(d.sub)}</span></button>`; }).join("") + `</div>`;
    });
    body.innerHTML = html || `<div class="hx-empty"><p>No results for “${esc(q)}”.</p><p class="small muted">Check the spelling, try a shorter word, or <button class="linkish" data-m="ask">ask it as a question</button>.</p></div>`;
    hl();
  }

  function renderAsk(q, enter) {
    const body = ov.querySelector("#hx-body");
    const mine = myQuestions();
    if (!q.trim()) {
      const cur = curLesson(), QA = window.QA || {};
      const sug = cur && QA[cur] ? QA[cur].map(x => x[0]) : ["Why did Stalin win the power struggle?", "What caused hyperinflation in 1923?", "Why did Prohibition fail?", "Why did the League fail in Abyssinia?", "How do I answer a part (c) question?"];
      body.innerHTML = `<div class="hx-empty"><p>Type any question about the course in your own words, and the helper will find the answer.</p><h5>${cur ? "Questions about this lesson" : "Try asking"}</h5><div class="hx-sugq">${sug.map(s => `<button data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div>${mine}</div>`;
      return;
    }
    const { res, full, qt } = AI.query(q);
    const cur = curLesson(), qn = norm(q), qw = [...QWORDS].filter(w => new RegExp("\\b" + w + "\\b").test(qn));
    res.forEach(r => { if (cur && r.d.id === cur) r.s *= 1.15; if (r.d.src === "core") r.s *= 1.06; if (qw.length && qw.some(w => norm(r.d.q).includes(w))) r.s *= 1.06; });
    res.sort((a, b) => b.s - a.s);
    const top = res[0], conf = top ? top.cov : 0;
    const cite = d => { const L = d.id && window.LESSONS[d.id]; return L ? `<a class="hx-src" href="#${L.id}" data-close>Read more: Lesson ${L.ch}.${L.n}, ${esc(L.title)} →</a>` : ""; };
    const seenQ = new Set(); const rel = res.slice(1).filter(r => { const k = (r.d.show || r.d.q); if (seenQ.has(k) || k === (top && (top.d.show || top.d.q))) return false; seenQ.add(k); return r.s > top.s * 0.4 && r.cov > 0.3; }).slice(0, 4);
    const teacherBox = `<div class="hx-teach"><p><b>Not what you were looking for?</b> Send your question to your teacher. The reply will appear here.</p><button class="btn sm" data-askteacher>Ask my teacher</button><span class="hx-sent" hidden>Sent ✓ Your teacher will reply soon.</span></div>`;
    if (top && conf >= 0.6) {
      body.innerHTML = `<div class="hx-ans"><div class="hx-aq">${esc(top.d.show || top.d.q)}</div><p>${esc(top.d.a)}</p>${cite(top.d)}</div>
        ${rel.length ? `<h5>Related questions</h5><div class="hx-sugq">${rel.map(r => `<button data-sug="${esc(r.d.show || r.d.q)}">${esc(r.d.show || r.d.q)}</button>`).join("")}</div>` : ""}${teacherBox}${mine}`;
    } else {
      body.innerHTML = `<div class="hx-empty"><p>I couldn't find a clear answer to that${enter ? "" : " yet"}.</p>${res.length ? `<h5>Did you mean…</h5><div class="hx-sugq">${res.slice(0, 4).map(r => `<button data-sug="${esc(r.d.show || r.d.q)}">${esc(r.d.show || r.d.q)}</button>`).join("")}</div>` : ""}</div>${teacherBox}${mine}`;
    }
    body.querySelectorAll("[data-close]").forEach(a => a.addEventListener("click", close));
  }
  function render(enter) { const q = ov.querySelector("#hx-q").value; if (mode === "ask") renderAsk(q, enter); else renderSearch(q); }

  /* ---------- Ask my teacher ---------- */
  function myQuestions() {
    const S = window.Store; if (!S || !S.cache) return "";
    const list = Object.entries(S.cache).filter(([k, v]) => k.startsWith("ask-") && v && v.q).sort((a, b) => (b[1].at || 0) - (a[1].at || 0)).slice(0, 6);
    if (!list.length) return "";
    return `<h5>Your questions to your teacher</h5><div class="hx-mine">${list.map(([k, v]) => `<div class="hx-myq"><p class="q">${esc(v.q)}</p>${v.feedback ? `<p class="a"><b>Reply:</b> ${esc(v.feedback)}</p>` : `<p class="w">Waiting for a reply…</p>`}</div>`).join("")}</div>`;
  }
  async function askTeacher() {
    const S = window.Store, q = ov.querySelector("#hx-q").value.trim(); if (!q) return;
    if (!S || S.mode === "guest") { window.App.toast("Sign in with your own account to send questions to your teacher."); return; }
    const cur = curLesson(), id = "ask-" + Date.now().toString(36);
    const ok = await S.save(id, { kind: "ask", q: q.slice(0, 600), lesson: cur || "", at: Date.now() });
    const b = ov.querySelector("[data-askteacher]"), s = ov.querySelector(".hx-sent");
    if (ok) { if (b) b.hidden = true; if (s) s.hidden = false; } else window.App.toast("Couldn't send just now. Check your connection and try again.");
  }

  /* ---------- Why it matters today ---------- */
  function whyNow(id) {
    const w = (window.WHYNOW || {})[id], L = window.LESSONS[id]; if (!w || !L) return;
    const m = document.getElementById("modal");
    m.innerHTML = `<div class="box wn" role="dialog" aria-modal="true" aria-labelledby="wn-h"><button class="wn-x" data-wnx aria-label="Close">×</button>
      <div class="wn-kick">${ICON.globe}Why it matters today</div><h3 id="wn-h">${esc(L.title)}</h3>
      <div class="wn-sec"><h4>The connection</h4><p>${esc(w[0])}</p></div>
      <div class="wn-sec"><h4>A skill for life</h4><p>${esc(w[1])}</p></div>
      <div class="wn-sec wn-q"><h4>Think about it</h4><p>${esc(w[2])}</p></div>
      <p class="small muted" style="margin:14px 0 0">Extra: this isn't part of the lesson or the tests.</p></div>`;
    m.hidden = false;
    const x = () => { m.hidden = true; m.onclick = null; document.removeEventListener("keydown", k); };
    const k = e => { if (e.key === "Escape") x(); };
    m.onclick = e => { if (e.target === m || e.target.closest("[data-wnx]")) x(); };
    document.addEventListener("keydown", k);
    setTimeout(() => { const b = m.querySelector("[data-wnx]"); if (b) b.focus(); }, 20);
  }

  /* ---------- wiring ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-help]"); if (b) { e.preventDefault(); open(b.dataset.help); return; }
    const w = e.target.closest("[data-whynow]"); if (w) { e.preventDefault(); whyNow(w.dataset.whynow); }
  });
  document.addEventListener("keydown", e => {
    const t = e.target, typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    if (e.key === "Escape" && ov && !ov.hidden) { e.preventDefault(); close(); return; }
    if (!window.Store || !window.Store.user()) return;
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) { e.preventDefault(); open("search"); }
  });
  window.addEventListener("hashchange", close);
  window.Help = { open, close, whyNow, ICON, _idx: () => (ensure(), { SI, AI }), norm, toks };
})();
