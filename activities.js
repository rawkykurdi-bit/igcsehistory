/* Interactive components. Each mount(el, spec, saved, save) draws into el and calls save(state) on change. */
(function () {
  const { esc, inline } = window.V;
  const shuffle = (a, seed = 7) => { const r = a.slice(); let s = seed; for (let i = r.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const debounce = (f, ms = 700) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => f(...a), ms); }; };
  const savedTag = () => `<span class="saved" aria-live="polite"></span>`;
  const flashSaved = el => { const s = el.querySelector(".saved"); if (s) { s.textContent = "✓ Saved"; clearTimeout(s._t); s._t = setTimeout(() => s.textContent = "", 2000); } };

  // ---------- SORT (tap a card, then tap a box) ----------
  function sort(el, a, sv, save) {
    const st = sv && sv.place ? sv : { place: {} };
    const order = shuffle(a.items.map((_, i) => i), a.items.length * 3);
    const draw = (checked) => {
      const inBucket = b => order.filter(i => st.place[i] === b);
      el.innerHTML = `<div class="pool" data-b="-1" aria-label="Cards to sort">${inBucket(undefined).concat(order.filter(i => st.place[i] === -1)).map(card).join("") || `<span class="muted small">All cards placed.</span>`}</div>
        <div class="buckets">${a.buckets.map((b, bi) => `<div class="bucket" data-b="${bi}" role="button" tabindex="0"><b>${esc(b)}</b>${inBucket(bi).map(card).join("")}</div>`).join("")}</div>
        <div style="display:flex;gap:10px;align-items:center;margin-top:12px;flex-wrap:wrap"><button class="btn sm" data-check>Check my sort</button><button class="btn sm ghost" data-reset>Start again</button>${savedTag()}</div>
        <div class="fbarea"></div>`;
      function card(i) {
        const cls = checked && st.place[i] !== undefined && st.place[i] !== -1 ? (st.place[i] === a.items[i][1] ? "right" : "wrong") : "";
        return `<button class="card-i ${cls} ${sel === i ? "sel" : ""}" data-i="${i}">${inline(a.items[i][0])}</button>`;
      }
      if (checked) {
        const placed = a.items.filter((_, i) => st.place[i] !== undefined && st.place[i] !== -1).length;
        const right = a.items.filter((it, i) => st.place[i] === it[1]).length;
        el.querySelector(".fbarea").innerHTML = `<div class="fb ${right === a.items.length ? "good" : "info"}"><b>${right} of ${a.items.length} correct.</b> ${placed < a.items.length ? "Place every card first. " : ""}${right < a.items.length ? "Cards in red are in the wrong box: think again and move them." : (a.explain ? inline(a.explain) : "Excellent sorting!")}</div>`;
      }
    };
    let sel = null;
    el.addEventListener("click", e => {
      const c = e.target.closest(".card-i"), b = e.target.closest("[data-b]");
      if (e.target.closest("[data-check]")) { const right = a.items.filter((it, i) => st.place[i] === it[1]).length; st.score = right; st.total = a.items.length; st.done = true; save(st); flashSaved(el); draw(true); return; }
      if (e.target.closest("[data-reset]")) { st.place = {}; sel = null; save(st); draw(); return; }
      if (c) { sel = sel === +c.dataset.i ? null : +c.dataset.i; draw(); e.stopPropagation(); return; }
      if (b && sel !== null) { st.place[sel] = +b.dataset.b; sel = null; save(st); flashSaved(el); draw(); }
    });
    draw(!!st.done);
  }

  // ---------- ORDER (chronology, with a right answer) / RANK (opinion) ----------
  // ---------- TIMELINE (tap the events in the order they happened) ----------
  function timeline(el, a, sv, save) {
    const n = a.items.length;
    const st = sv && Array.isArray(sv.got) ? sv : (sv && sv.done && sv.score === n ? { got: a.items.map((_, i) => i), tries: 0, done: true, score: n, total: n } : { got: [], tries: 0 });
    const pool = shuffle(a.items.map((_, i) => i), 11);
    let msg = "", wrong = -1, hint = -1;
    const draw = () => {
      const done = st.got.length === n, next = st.got.length;
      el.innerHTML = `<div class="tl">
        <ol class="tl-line">${a.items.map((_, p) => p < next
          ? `<li class="on"><b>${p + 1}</b><span>${inline(a.items[st.got[p]])}</span></li>`
          : `<li class="${p === next && !done ? "cur" : ""}"><b>${p + 1}</b><span>${p === next ? (p === 0 ? "Tap the earliest event" : "What happened next?") : ""}</span></li>`).join("")}</ol>
        ${done ? "" : `<div class="tl-pool" role="group" aria-label="Events to place">${pool.filter(i => !st.got.includes(i)).map(i => `<button type="button" class="tl-card${i === wrong ? " no" : ""}${i === hint ? " hint" : ""}" data-ev="${i}">${inline(a.items[i])}</button>`).join("")}</div>
        <div class="tl-foot"><span class="tl-msg" aria-live="polite">${msg}</span><button type="button" class="tl-hint" data-hint>Show me a hint</button></div>`}
      </div>${savedTag()}<div class="fbarea">${done ? `<div class="fb good"><b>Timeline complete!</b> ${a.explain ? inline(a.explain) : "You put every event in the right order."}</div>` : ""}</div>`;
    };
    el.addEventListener("click", e => {
      const c = e.target.closest("[data-ev]");
      if (c) {
        const i = +c.dataset.ev, need = st.got.length;
        hint = -1;
        if (i === need) { st.got.push(i); wrong = -1; msg = st.got.length === n ? "" : "✓ Correct. Keep going."; }
        else { st.tries++; wrong = i; msg = "Not yet: something else happened before that. Try another one."; }
        st.done = st.got.length === n; st.score = st.done ? n : st.got.length; st.total = n;
        save(st); draw(); if (st.done) flashSaved(el);
        return;
      }
      if (e.target.closest("[data-hint]")) { hint = st.got.length; wrong = -1; msg = "The glowing card comes next."; draw(); }
    });
    draw();
  }

  function orderish(el, a, sv, save, graded) {
    const st = sv && sv.seq ? sv : { seq: graded ? shuffle(a.items.map((_, i) => i), 11) : a.items.map((_, i) => i), why: "" };
    const draw = (checked) => {
      el.innerHTML = `<ol class="rank">${st.seq.map((i, pos) => `<li style="${checked ? `border-color:${i === pos ? "var(--good)" : "var(--bad)"}` : ""}"><span>${inline(a.items[i])}</span><span class="mv"><button data-up="${pos}" aria-label="Move up">↑</button><button data-dn="${pos}" aria-label="Move down">↓</button></span></li>`).join("")}</ol>
      ${graded ? `<button class="btn sm" data-check>Check order</button>` : `<label class="f">${esc(a.justify || "Explain your top choice.")}<textarea data-why placeholder="I put … first because …">${esc(st.why || "")}</textarea></label>`}
      ${savedTag()}<div class="fbarea"></div>`;
      if (checked) {
        const right = st.seq.filter((i, p) => i === p).length;
        el.querySelector(".fbarea").innerHTML = `<div class="fb ${right === a.items.length ? "good" : "info"}"><b>${right} of ${a.items.length} in the right place.</b> ${right === a.items.length ? (a.explain ? inline(a.explain) : "Perfect chronology!") : "Red items are out of place. Keep moving them."}</div>`;
      }
    };
    el.addEventListener("click", e => {
      const u = e.target.closest("[data-up]"), d = e.target.closest("[data-dn]");
      if (u || d) { const p = +(u ? u.dataset.up : d.dataset.dn), q = u ? p - 1 : p + 1; if (q < 0 || q >= st.seq.length) return;[st.seq[p], st.seq[q]] = [st.seq[q], st.seq[p]]; save(st); draw(); flashSaved(el); el.querySelectorAll("[data-" + (u ? "up" : "dn") + "]")[q]?.focus(); }
      if (e.target.closest("[data-check]")) { st.score = st.seq.filter((i, p) => i === p).length; st.total = a.items.length; st.done = true; save(st); draw(true); }
    });
    const sw = debounce(() => { save(st); flashSaved(el); });
    el.addEventListener("input", e => { if (e.target.matches("[data-why]")) { st.why = e.target.value; st.done = st.why.trim().length > 20; sw(); } });
    draw(graded && st.done);
  }

  // ---------- MATCH ----------
  function match(el, a, sv, save) {
    const st = sv && sv.pick ? sv : { pick: {} };
    const defs = shuffle(a.pairs.map((_, i) => i), 5);
    const draw = checked => {
      el.innerHTML = a.pairs.map((p, i) => `<div class="match-row ${checked ? (+st.pick[i] === i ? "right" : "wrong") : ""}"><b>${esc(p[0])}</b>
        <select data-i="${i}" aria-label="Meaning of ${esc(p[0])}"><option value="">Choose the meaning…</option>${defs.map(d => `<option value="${d}" ${+st.pick[i] === d && st.pick[i] !== "" && st.pick[i] !== undefined ? "selected" : ""}>${esc(a.pairs[d][1])}</option>`).join("")}</select></div>`).join("")
        + `<button class="btn sm" data-check>Check matches</button> ${savedTag()}<div class="fbarea"></div>`;
      if (checked) { const r = a.pairs.filter((_, i) => +st.pick[i] === i && st.pick[i] !== "").length; el.querySelector(".fbarea").innerHTML = `<div class="fb ${r === a.pairs.length ? "good" : "info"}"><b>${r} of ${a.pairs.length} correct.</b></div>`; }
    };
    el.addEventListener("change", e => { if (e.target.dataset.i) { st.pick[e.target.dataset.i] = e.target.value; save(st); flashSaved(el); } });
    el.addEventListener("click", e => { if (e.target.closest("[data-check]")) { st.score = a.pairs.filter((_, i) => +st.pick[i] === i && st.pick[i] !== "").length; st.total = a.pairs.length; st.done = true; save(st); draw(true); } });
    draw(!!st.done);
  }

  // ---------- TABLE ----------
  function table(el, a, sv, save) {
    const st = sv && sv.cells ? sv : { cells: {} };
    el.innerHTML = `<div class="scroll"><table class="tbl"><thead><tr><th></th>${a.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>
      ${a.rows.map((r, ri) => `<tr><th>${inline(r)}</th>${a.cols.map((_, ci) => `<td><textarea data-k="${ri}_${ci}" aria-label="${esc(r)}: ${esc(a.cols[ci])}">${esc(st.cells[ri + "_" + ci] || "")}</textarea></td>`).join("")}</tr>`).join("")}</tbody></table></div>${savedTag()}
      ${a.answer ? `<details class="reveal"><summary>Compare with a model answer</summary>${window.V.paras(a.answer)}</details>` : ""}`;
    const sw = debounce(() => { save(st); flashSaved(el); });
    el.addEventListener("input", e => { if (e.target.dataset.k) { st.cells[e.target.dataset.k] = e.target.value; st.done = Object.values(st.cells).filter(v => v.trim()).length >= Math.ceil(a.rows.length * a.cols.length / 2); sw(); } });
  }

  // ---------- WRITE ----------
  function write(el, a, sv, save) {
    const st = sv && sv.text !== undefined ? sv : { text: "" };
    el.innerHTML = `<p class="qtext"><b>${inline(a.prompt)}</b></p>
      ${a.starters ? `<div class="starter" aria-label="Sentence starters">${a.starters.map(s => `<button type="button" data-s="${esc(s)}">${esc(s)}</button>`).join("")}</div>` : ""}
      <textarea data-w rows="7" placeholder="Write your answer here…">${esc(st.text)}</textarea><div class="wc"></div>${savedTag()}
      ${a.answer ? `<details class="reveal"><summary>See what a strong answer includes</summary>${window.V.paras(a.answer)}</details>` : ""}`;
    const ta = el.querySelector("textarea"), wc = el.querySelector(".wc");
    const count = () => wc.textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + " words";
    const sw = debounce(() => { save(st); flashSaved(el); });
    ta.addEventListener("input", () => { st.text = ta.value; st.done = ta.value.trim().split(/\s+/).length >= 25; count(); sw(); });
    el.addEventListener("click", e => { const b = e.target.closest("[data-s]"); if (b) { ta.value += (ta.value && !/\s$/.test(ta.value) ? " " : "") + b.dataset.s + " "; ta.focus(); ta.dispatchEvent(new Event("input")); } });
    count();
  }

  // ---------- SOURCE WORK ----------
  function source(el, a, sv, save) {
    const st = sv && sv.ans ? sv : { ans: {} };
    el.innerHTML = a.qs.map((q, i) => `<div class="srcq"><p class="qtext"><b>${i + 1}. ${inline(q.q)}</b>${q.marks ? ` <span class="muted small">(${q.marks} marks)</span>` : ""}</p>
      <textarea data-i="${i}" rows="4" placeholder="Your answer…">${esc(st.ans[i] || "")}</textarea>
      ${q.a ? `<details class="reveal"><summary>Check your answer</summary>${window.V.paras(q.a)}</details>` : ""}</div>`).join("") + savedTag();
    const sw = debounce(() => { save(st); flashSaved(el); });
    el.addEventListener("input", e => { const t = e.target.closest("textarea[data-i]"); if (!t) return; st.ans[t.dataset.i] = t.value; st.done = Object.values(st.ans).filter(v => v.trim().split(/\s+/).length >= 8).length >= Math.min(2, a.qs.length); sw(); });
  }

  // ---------- IMPROVE A WEAK ANSWER ----------
  function improve(el, a, sv, save) {
    const st = sv && sv.text !== undefined ? sv : { text: "", mark: "", notes: "" };
    el.innerHTML = `<div class="exam"><div class="eh"><span>Mark it, then improve it</span>${a.marks ? `<span>${a.marks} marks</span>` : ""}</div><div class="eb">
      <p class="qtext"><b>Exam question:</b> ${inline(a.q)}</p>
      <div class="weak"><div class="lab">A student's answer</div>${window.V.paras(a.weak)}</div>
      <label class="f">1. What mark would you give it, and why? What is missing or wrong?<textarea data-n rows="3" placeholder="I would give it … because…">${esc(st.notes)}</textarea></label>
      <details class="reveal"><summary>See the examiner's comments</summary>${a.mark ? `<p><b>Mark: ${esc(a.mark)}</b></p>` : ""}<ul>${a.issues.map(t => `<li>${inline(t)}</li>`).join("")}</ul></details>
      <label class="f">2. Rewrite it so it would reach the top level<textarea data-t rows="8" placeholder="Rewrite the answer here…">${esc(st.text)}</textarea></label>${savedTag()}
      ${a.better ? `<details class="reveal"><summary>Compare with an improved answer</summary>${window.V.paras(a.better)}</details>` : ""}
    </div></div>`;
    const sw = debounce(() => { save(st); flashSaved(el); });
    el.querySelector("[data-n]").addEventListener("input", e => { st.notes = e.target.value; sw(); });
    el.querySelector("[data-t]").addEventListener("input", e => { st.text = e.target.value; st.done = st.text.trim().split(/\s+/).length >= 40; sw(); });
  }

  function activity(el, a, sv, save) {
    el.innerHTML = "";
    const box = document.createElement("div");
    el.appendChild(box);
    ({ sort, match, table, write, source, improve, order: timeline, rank: (e, x, s, f) => orderish(e, x, s, f, false) }[a.t] || write)(box, a, sv, save);
  }

  // ---------- MCQ quiz ----------
  function quiz(el, qs, sv, save, opts = {}) {
    const st = sv && sv.ans ? sv : { ans: {} };
    const draw = () => {
      const answered = Object.keys(st.ans).length, right = qs.filter((q, i) => st.ans[i] === q.a).length;
      el.innerHTML = qs.map((q, i) => {
        const got = st.ans[i];
        return `<div class="mcq"><div class="qq">${i + 1}. ${inline(q.q)}</div><div class="opts">${q.o.map((o, oi) => {
          const cls = got === undefined ? "" : oi === q.a ? "right" : oi === got ? "wrong" : "";
          return `<button data-q="${i}" data-o="${oi}" ${got !== undefined ? "disabled" : ""} class="${cls}">${inline(o)}</button>`;
        }).join("")}</div>${got !== undefined ? `<div class="fb ${got === q.a ? "good" : "bad"}">${got === q.a ? "<b>Correct.</b> " : "<b>Not quite.</b> "}${inline(q.why || "")}</div>` : ""}</div>`;
      }).join("") + `<div class="fb info"><b>Score: ${right} / ${qs.length}</b>${answered < qs.length ? ` · ${qs.length - answered} still to answer` : (right === qs.length ? " · Brilliant!" : " · Re-read the parts you missed, then try again.")}
        ${answered === qs.length && !opts.locked ? ` <button class="btn sm ghost" data-retry style="margin-left:8px">Try again</button>` : ""}</div>`;
    };
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-o]");
      if (b) { st.ans[b.dataset.q] = +b.dataset.o; st.score = qs.filter((q, i) => st.ans[i] === q.a).length; st.total = qs.length; st.done = Object.keys(st.ans).length === qs.length; if (st.done && st.best === undefined) st.first = st.score; st.best = Math.max(st.best || 0, st.done ? st.score : 0); save(st); draw(); }
      if (e.target.closest("[data-retry]")) { st.ans = {}; st.done = false; save(st); draw(); el.scrollIntoView({ behavior: "smooth" }); }
    });
    draw();
  }

  // ---------- EXAM practice ----------
  const LEVELS = {
    a: { marks: 6, rows: [["Level 1", "1–2", "A simple comment about the impression, with little or no detail from the extract."], ["Level 2", "3–4", "The impression is identified and supported with some detail from the extract."], ["Level 3", "5–6", "The impression is explained, supported by well-chosen detail and comments on the author's language, tone or choice of content."]] },
    b: { marks: 8, rows: [["Level 1", "1–2", "Simple or general statements; little accurate knowledge."], ["Level 2", "3–5", "Effects (or causes) are described or partly explained, with some accurate knowledge."], ["Level 3", "6–8", "Two effects (or causes) are clearly explained and linked to the outcome, backed by accurate, relevant knowledge. (Only one explained = 4 marks maximum.)"]] },
    c: { marks: 16, rows: [["Level 1", "1–4", "A simple or general answer with limited knowledge."], ["Level 2", "5–8", "Some explanation, mostly describing; knowledge is accurate but limited. A judgement may be given but is not supported."], ["Level 3", "9–12", "Explanation of the given factors with accurate knowledge; a judgement is made with some support."], ["Level 4", "13–16", "A sustained explanation covering at least three factors (including your own), arguments for and against, and a clear overall judgement with criteria."]] },
    feat: { marks: 6, rows: [["Each feature", "1 mark", "for identifying a valid feature (two features = 2 marks)."], ["Supporting detail", "up to 2 marks per feature", "for accurate, specific information that develops the feature (facts, names, dates, examples)."]] },
    src: { marks: 8, rows: [["Level 1", "1–2", "A simple comparison of what the sources say, with little use of their content."], ["Level 2", "3–5", "Identifies where the sources agree and/or differ, using their content."], ["Level 3", "6–8", "Explains how far Source A supports Source B, covering both agreement and difference, with a supported judgement about the extent of support."]] },
    int: { marks: 16, rows: [["Level 1", "1–4", "Simple comments on the extract or general own knowledge."], ["Level 2", "5–8", "Some analysis of the interpretation, supported by limited own knowledge."], ["Level 3", "9–12", "Analysis of the interpretation using the extract and accurate own knowledge, with a judgement given."], ["Level 4", "13–16", "Sustained evaluation of the interpretation, using the extract and wide own knowledge to argue both for and against, with a well-supported overall judgement."]] },
    chg: { marks: 16, rows: [["Level 1", "1–4", "A simple or general answer with limited knowledge."], ["Level 2", "5–8", "Some description of what changed and what stayed the same; limited analysis."], ["Level 3", "9–12", "Explains change and continuity with accurate knowledge across the period; a judgement is given."], ["Level 4", "13–16", "A sustained analysis of the extent of change across the whole period, including your own points, with a clear judgement and criteria."]] }
  };
  const ADVICE = {
    a: ["Answer straight away: 'The author gives the impression that…'", "Quote short phrases from the extract to prove it.", "Comment on word choice and tone (positive? critical? emotional?).", "Aim for about 10 minutes."],
    b: ["Write two paragraphs: 'One effect was…' and 'Another effect was…'.", "Use linking phrases: 'this led to…', 'as a result…', 'because at this time…'.", "Give specific facts: names, dates, numbers.", "Aim for about 15 minutes."],
    c: ["Start with a direct answer to 'How far do you agree?'.", "Write a paragraph on each bullet point, then at least one factor of your own.", "Compare the factors: which mattered most, and why?", "Finish with a judgement and your reason (criteria). Aim for about 25 minutes."],
    feat: ["Write two short paragraphs: 'One feature was…' and 'Another feature was…'.", "Give 2 specific supporting details for each feature (facts, names, numbers).", "Don't write an essay: about 8 minutes."],
    src: ["Say what Source A says and what Source B says about the topic.", "Show where they AGREE, quoting each source.", "Show where they DIFFER or where one says something the other doesn't.", "Finish with a judgement: 'Source A supports Source B to a large/some/limited extent because…'. About 12 minutes."],
    int: ["Say what the interpretation in Extract C claims.", "Use the extract and your own knowledge to support it.", "Then use your own knowledge to challenge it: what other factors or evidence?", "Finish with a clear judgement: how far do you agree, and why? About 25 minutes."],
    chg: ["Start with a direct answer: a great deal / some / little change.", "Explain what changed, using the bullet points and your own knowledge across the WHOLE period.", "Explain what stayed the same (continuity).", "Finish with a judgement about the extent of change, with a reason. About 25 minutes."]
  };
  function exam(el, x, sv, save, teacher) {
    const L = LEVELS[x.type] || LEVELS.c, st = sv && sv.text !== undefined ? sv : { text: "", self: null };
    const label = x.label || { a: "Part (a) · Extract question", b: "Part (b) · Explain two", c: "Part (c) · How far do you agree?", feat: "Part (a) · Describe two features", src: "Part (b) · Source comparison", int: "Part (c) · Interpretation", chg: "Part (c) · How far did it change?" }[x.type] || "Exam practice";
    el.innerHTML = `<div class="exam"><div class="eh"><span>${label}</span><span>${L.marks} marks</span></div><div class="eb">
      ${(x.sources || []).map(sr => `<div class="src"><div class="lab"><b>${esc(sr.label)}</b><span class="orig">${esc(sr.origin)}</span></div><blockquote>${inline(sr.text)}</blockquote></div>`).join("")}
      ${x.extract ? `<div class="src int"><div class="lab"><b>${esc(x.extract.label || "Extract A")}</b><span class="orig">${esc(x.extract.origin)}</span></div><blockquote>${inline(x.extract.text)}</blockquote></div>` : ""}
      <p class="qtext">${inline(x.q)}</p>
      ${x.stimulus ? `<p>You may use the following in your answer:</p><ul>${x.stimulus.map(s => `<li>${inline(s)}</li>`).join("")}</ul><p><b>You must also use information of your own.</b></p>` : ""}
      ${x.type === "a" ? `<p class="small muted">You must use Extract A to explain your answer.</p>` : ""}${x.type === "int" ? `<p class="small muted">Explain your answer, using Extract C and your own knowledge of the historical context.</p>` : ""}${x.type === "src" ? `<p class="small muted">Explain your answer.</p>` : ""}
      <details class="reveal"><summary>How to answer this question</summary><ul>${(x.tips || ADVICE[x.type] || []).map(t => `<li>${inline(t)}</li>`).join("")}</ul>${x.plan ? `<p><b>Planning prompts:</b></p><ul>${x.plan.map(p => `<li>${inline(p)}</li>`).join("")}</ul>` : ""}</details>
      <label class="f" style="margin-top:14px">Your answer<textarea data-ex rows="10" placeholder="Write your answer here. It saves as you type.">${esc(st.text)}</textarea></label><div class="wc"></div>${savedTag()}
      <div data-after ${st.text.trim().split(/\s+/).length > 30 || teacher ? "" : "hidden"}>
        <h4 style="margin-top:16px">Mark your answer</h4><div class="levels">${L.rows.map(r => `<div><b>${r[0]} (${r[1]} marks):</b> ${esc(r[2])}</div>`).join("")}</div>
        <p class="small">What mark do you think you got?</p>
        <div class="selfmark">${Array.from({ length: L.marks + 1 }, (_, i) => `<button data-m="${i}" class="${st.self === i ? "on" : ""}">${i}</button>`).join("")}</div>
        ${x.model ? `<details class="reveal"><summary>Read a model answer</summary>${window.V.paras(x.model)}</details>` : ""}
        ${(window.LEVELED || {})[x.q] ? `<details class="reveal lvx"><summary>See this answer written at each level</summary><p class="small muted">The same question answered at different levels, with a note on why each answer gets its mark.</p>${window.LEVELED[x.q].map(a => `<div class="lvx-a"><div class="lvx-h"><b>${esc(a.lv)}</b><span>${esc(a.mk)}</span></div>${window.V.paras(a.t)}<p class="lvx-why"><b>Why this level:</b> ${esc(a.why)}</p></div>`).join("")}</details>` : ""}
      </div>
      <p class="small muted" data-lock ${st.text.trim().split(/\s+/).length > 30 || teacher ? "hidden" : ""}>Write at least 30 words to unlock the mark scheme and model answer.</p>
    </div></div>`;
    const ta = el.querySelector("[data-ex]"), wc = el.querySelector(".wc");
    const count = () => { const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0; wc.textContent = n + " words"; if (n > 30) { el.querySelector("[data-after]").hidden = false; el.querySelector("[data-lock]").hidden = true; } };
    const sw = debounce(() => { save(st); flashSaved(el); });
    ta.addEventListener("input", () => { st.text = ta.value; st.done = st.text.trim().split(/\s+/).length > 30; count(); sw(); });
    el.addEventListener("click", e => { const m = e.target.closest("[data-m]"); if (m) { st.self = +m.dataset.m; st.max = L.marks; save(st); el.querySelectorAll("[data-m]").forEach(b => b.classList.toggle("on", b === m)); flashSaved(el); } });
    count();
  }

  window.A = { activity, quiz, exam, LEVELS, ADVICE, debounce };
})();
