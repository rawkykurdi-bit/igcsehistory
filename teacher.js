/* Teacher dashboard */
(function () {
  const { esc, paras } = window.V;
  const C = window.COURSE;
  const $ = (s, r = document) => r.querySelector(s);
  let state = { year: "y10", book: "ussr", data: null };

  async function dashboard(app) {
    if (!window.Store.isTeacher()) { location.hash = "#home"; return; }
    document.body.dataset.book = "";
    app.innerHTML = window.Views.topbar([["Teacher dashboard"]]) + `<main>
      <section class="hero" style="padding-bottom:30px"><div class="wrap" style="grid-template-columns:1fr"><div><div class="kicker">Teacher dashboard</div><h1>Class progress</h1>
      <p class="lead">See who has done what, spot the lessons the class found hard, read students' answers and give feedback.</p></div></div></section>
      <section class="band"><div class="wrap">
        <div class="filters">
          <label>Class<select id="f-year">${C.years.map(y => `<option value="${y.id}" ${y.id === state.year ? "selected" : ""}>${esc(y.name)}</option>`).join("")}</select></label>
          <label>Book<select id="f-book"></select></label>
          <button class="btn sm ghost" data-act="reload">Refresh</button>
          <button class="btn sm ghost" data-act="csv">Export CSV</button>
        </div>
        <div id="dash"><p class="muted">Loading students…</p></div>
      </div></section></main>` + window.Views.foot();
    const fillBooks = () => { const y = C.years.find(x => x.id === state.year); if (!y.books.includes(state.book)) state.book = y.books[0]; $("#f-book").innerHTML = y.books.map(b => `<option value="${b}" ${b === state.book ? "selected" : ""}>${esc(C.books[b].short)}</option>`).join(""); };
    fillBooks();
    $("#f-year").onchange = e => { state.year = e.target.value; fillBooks(); load(); };
    $("#f-book").onchange = e => { state.book = e.target.value; draw(); };
    app.onclick = e => {
      if (e.target.closest("[data-act=reload]")) load();
      if (e.target.closest("[data-act=csv]")) csv();
      const c = e.target.closest("[data-cell]"); if (c) openWork(c.dataset.uid, c.dataset.cell);
    };
    load();
  }

  async function load() {
    $("#dash").innerHTML = `<p class="muted">Loading students…</p>`;
    try {
      const studs = (await window.Store.students()).filter(s => s.year === state.year).sort((a, b) => a.name.localeCompare(b.name));
      const items = await Promise.all(studs.map(s => window.Store.itemsFor(s.uid).catch(() => ({}))));
      state.data = studs.map((s, i) => ({ s, items: items[i] }));
      draw();
    } catch (e) { $("#dash").innerHTML = `<div class="fb bad">Couldn't load students: ${esc(e.message)}. Check the Firestore rules in the README.</div>`; }
  }

  const cols = () => [...window.Views.bookLessons(state.book).map(l => ({ id: l.id, label: l.ch + "." + l.n + " " + l.title, kind: "lesson" })), ...window.Views.bookTests(state.book).map(t => ({ id: t.id, label: t.title, kind: "test" }))];
  function level(rec, kind) {
    if (!rec || !Object.keys(rec).length) return [0, ""];
    if (kind === "test") { const q = rec.quiz; if (!q || !q.done) return [1, "…"]; const p = q.score / q.total; return [p >= .8 ? 4 : p >= .6 ? 3 : 2, Math.round(p * 100)]; }
    const c = rec.check; const p = c && c.done ? c.score / c.total : null;
    if (!rec.complete) return [1, p == null ? "…" : Math.round(p * 100)];
    return [p == null ? 3 : p >= .8 ? 4 : p >= .6 ? 3 : 2, p == null ? "✓" : Math.round(p * 100)];
  }

  function draw() {
    const d = state.data; if (!d) return;
    const cs = cols(), b = C.books[state.book];
    if (!d.length) { $("#dash").innerHTML = `<div class="callout"><h4>No students yet</h4><p>Students appear here once they create an account with the ${esc(state.year === "y10" ? "Year 10" : "Year 11")} class code <b>${esc([].concat(window.APP_CONFIG.classCodes[state.year])[0])}</b>.${window.Store.mode === "demo" ? " In demo mode you only see accounts made on this device." : ""}</p></div>`; return; }
    if (!cs.length) { $("#dash").innerHTML = `<div class="callout"><h4>${esc(b.short)}: lessons coming soon</h4><p>Pick another book to see progress.</p></div>`; return; }
    const lessonCols = cs.filter(c => c.kind === "lesson");
    const doneCount = r => lessonCols.filter(c => r.items[c.id] && r.items[c.id].complete).length;
    const avgDone = Math.round(d.reduce((a, r) => a + doneCount(r), 0) / d.length / lessonCols.length * 100);
    const checks = d.flatMap(r => lessonCols.map(c => r.items[c.id]?.check).filter(x => x && x.done).map(x => x.score / x.total));
    const avgCheck = checks.length ? Math.round(checks.reduce((a, x) => a + x, 0) / checks.length * 100) : 0;
    const perLesson = lessonCols.map(c => { const xs = d.map(r => r.items[c.id]?.check).filter(x => x && x.done).map(x => x.score / x.total); const cf = d.map(r => r.items[c.id]?.conf).filter(Boolean); return { c, n: xs.length, avg: xs.length ? xs.reduce((a, x) => a + x, 0) / xs.length : null, conf: cf.length ? cf.reduce((a, x) => a + x, 0) / cf.length : null }; });
    const weak = perLesson.filter(p => p.n).sort((a, b) => a.avg - b.avg).slice(0, 4);
    const asks = d.flatMap(r => lessonCols.map(c => ({ who: r.s.name, l: c.label, q: r.items[c.id]?.ask, uid: r.s.uid, id: c.id })).filter(x => x.q && x.q.trim()));
    const toMark = d.flatMap(r => cs.map(c => { const it = r.items[c.id]; const has = it && ((it.exam && it.exam.done) || (it.exam2 && it.exam2.done) || it.submitted); return has && !it.fbAt ? { who: r.s.name, l: c.label, uid: r.s.uid, id: c.id } : null; }).filter(Boolean));

    $("#dash").innerHTML = `
      <div class="stats">
        <div class="stat"><div class="v">${d.length}</div><div class="k">students in ${esc(state.year === "y10" ? "Year 10" : "Year 11")}</div></div>
        <div class="stat"><div class="v">${avgDone}%</div><div class="k">average lessons completed (${esc(b.short)})</div></div>
        <div class="stat"><div class="v">${avgCheck}%</div><div class="k">average checkpoint score</div></div>
        <div class="stat"><div class="v">${toMark.length}</div><div class="k">exam answers waiting for feedback</div></div>
      </div>
      <h2>Progress grid</h2>
      <div class="legend"><span><i style="background:var(--paper)"></i>Not started</span><span><i style="background:var(--warn-soft)"></i>In progress</span><span><i style="background:#f0c36a"></i>Done, under 60%</span><span><i style="background:#7cc79a"></i>Done, 60–79%</span><span><i style="background:var(--good)"></i>Done, 80%+</span><span><i style="outline:2px solid var(--accent);background:var(--paper)"></i>Feedback given</span><span>Numbers are checkpoint %. Click a cell to see the work.</span></div>
      <div class="scroll"><table class="grid-tbl"><thead><tr><th>Student</th><th>Done</th>${cs.map(c => `<th class="rot" title="${esc(c.label)}">${esc(c.label.length > 26 ? c.label.slice(0, 25) + "…" : c.label)}</th>`).join("")}</tr></thead>
      <tbody>${d.map(r => `<tr><th>${esc(r.s.name)}</th><td class="small">${doneCount(r)}/${lessonCols.length}</td>${cs.map(c => { const [lv, t] = level(r.items[c.id], c.kind); return `<td><button class="cell c${lv} ${r.items[c.id]?.fbAt ? "fbk" : ""}" data-uid="${esc(r.s.uid)}" data-cell="${esc(c.id)}" title="${esc(r.s.name + " · " + c.label)}">${esc(t)}</button></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
      <div class="grid2" style="margin-top:30px">
        <div class="box"><h4>Lessons the class found hardest</h4>${weak.length ? weak.map(p => `<p><b>${esc(p.c.label)}</b><br><span class="small muted">Checkpoint ${Math.round(p.avg * 100)}% · ${p.n} students${p.conf ? " · confidence " + p.conf.toFixed(1) + "/4" : ""}</span></p>`).join("") : `<p class="muted small">No checkpoint results yet.</p>`}</div>
        <div class="box"><h4>Waiting for your feedback</h4>${toMark.length ? toMark.slice(0, 12).map(x => `<p><button class="btn sm ghost" data-uid="${esc(x.uid)}" data-cell="${esc(x.id)}">Mark</button> ${esc(x.who)} · <span class="small">${esc(x.l)}</span></p>`).join("") : `<p class="muted small">All caught up.</p>`}</div>
        <div class="box"><h4>Questions students want to ask in class</h4>${asks.length ? asks.slice(0, 12).map(a => `<p><b>${esc(a.who)}</b> <span class="small muted">(${esc(a.l)})</span><br>${esc(a.q)}</p>`).join("") : `<p class="muted small">None yet.</p>`}</div>
      </div>`;
  }

  function openWork(uid, id) {
    const row = state.data.find(r => r.s.uid === uid), rec = row.items[id] || {};
    const L = window.LESSONS[id], T = window.TESTS[id];
    const m = $("#modal");
    const actHTML = L ? (L.do || []).map((a, i) => { const s = (rec.act || {})[i]; if (!s) return `<p class="muted small">${esc(a.title)}: not attempted</p>`;
      let body = "";
      if (s.text) body = `<p>${esc(s.text)}</p>`;
      if (s.why) body += `<p><b>Justification:</b> ${esc(s.why)}</p>`;
      if (s.cells) body += Object.entries(s.cells).filter(([, v]) => v.trim()).map(([k, v]) => { const [r, c] = k.split("_"); return `<p><b>${esc(a.rows[r])} · ${esc(a.cols[c])}:</b> ${esc(v)}</p>`; }).join("");
      if (s.total) body += `<p class="small">Score: ${s.score}/${s.total}</p>`;
      return `<div class="box" style="margin:8px 0"><h4>${esc(a.title)}</h4>${body || `<p class="small muted">Started</p>`}</div>`; }).join("") : "";
    const exams = L ? [[L.exam, rec.exam]].concat(L.exam2 ? [[L.exam2, rec.exam2]] : []) : (T ? T.exams.map((x, i) => [x, (rec.exams || {})[i]]) : []);
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Student work"><button class="x" data-close aria-label="Close">×</button>
      <div class="kicker muted">${esc(row.s.name)}</div><h2>${esc(L ? L.title : T.title)}</h2>
      ${L ? `<p><b>First answer to the essential question:</b> ${esc(rec.eq1 || "–")}</p><p><b>Final answer:</b> ${esc(rec.eq2 || "–")}</p>
        <p><b>Checkpoint:</b> ${rec.check && rec.check.done ? rec.check.score + "/" + rec.check.total : "not done"} · <b>Confidence:</b> ${rec.conf ? ["Lost", "Unsure", "Getting there", "Confident"][rec.conf - 1] : "–"} · <b>Status:</b> ${rec.complete ? "Complete" : "In progress"}</p>
        ${rec.ask ? `<p><b>Question for class:</b> ${esc(rec.ask)}</p>` : ""}<h3>Activities</h3>${actHTML}` : `<p><b>Quick-fire score:</b> ${rec.quiz && rec.quiz.done ? rec.quiz.score + "/" + rec.quiz.total : "not done"}</p>`}
      <h3>Exam answers</h3>${exams.map(([x, s]) => `<div class="box" style="margin:8px 0"><p class="small"><b>${esc(x.q)}</b></p>${s && s.text ? `<p style="white-space:pre-wrap">${esc(s.text)}</p><p class="small">Self-mark: ${s.self != null ? s.self + "/" + s.max : "–"} · ${s.text.trim().split(/\s+/).length} words</p>` : `<p class="muted small">Not answered.</p>`}</div>`).join("")}
      <h3>Your feedback</h3>
      <label class="f">Mark or grade (optional)<input id="fb-mark" class="inp" value="${esc(rec.mark || "")}" placeholder="e.g. 11/16 or Level 3"></label>
      <label class="f" style="margin-top:10px">Comment<textarea id="fb-text" placeholder="What went well… Even better if…">${esc(rec.feedback || "")}</textarea></label>
      <div style="display:flex;gap:10px;margin-top:12px"><button class="btn" data-savefb>Save feedback</button><button class="btn ghost" data-close>Close</button></div></div>`;
    m.hidden = false;
    m.onclick = async e => {
      if (e.target === m || e.target.closest("[data-close]")) { m.hidden = true; return; }
      if (e.target.closest("[data-savefb]")) {
        const fb = { feedback: $("#fb-text").value, mark: $("#fb-mark").value };
        try { await window.Store.feedback(uid, id, fb); Object.assign(rec, fb, { fbAt: Date.now() }); row.items[id] = rec; m.hidden = true; window.App.toast("Feedback saved. The student will see it."); draw(); }
        catch (er) { window.App.toast("Couldn't save: " + er.message); }
      }
    };
  }

  function csv() {
    const d = state.data || [], cs = cols();
    const head = ["Student", "Email", ...cs.map(c => c.label)];
    const lines = [head, ...d.map(r => [r.s.name, r.s.email, ...cs.map(c => { const it = r.items[c.id]; if (!it) return ""; const q = c.kind === "test" ? it.quiz : it.check; return (it.complete ? "done" : "started") + (q && q.done ? " " + q.score + "/" + q.total : ""); })])];
    const text = lines.map(l => l.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" })); a.download = `progress-${state.year}-${state.book}.csv`; a.click(); } catch {}
    try { navigator.clipboard.writeText(text).then(() => window.App.toast("CSV downloaded and copied to clipboard.")).catch(() => window.App.toast("CSV downloaded.")); } catch { window.App.toast("CSV downloaded."); }
  }

  window.Teacher = { dashboard };
})();
