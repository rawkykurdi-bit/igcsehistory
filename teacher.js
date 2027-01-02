/* Teacher dashboard */
(function () {
  const { esc, inline } = window.V;
  const C = window.COURSE;
  const $ = (s, r = document) => r.querySelector(s);
  let state = { year: "y10", book: "ussr", data: null, assign: [], open: null, form: false };

  async function dashboard(app) {
    if (!window.Store.isTeacher()) { location.hash = "#home"; return; }
    document.body.dataset.book = "";
    app.innerHTML = window.Views.topbar([["Teacher dashboard"]]) + `<main>
      <section class="hero tx" style="padding-bottom:30px"><div class="wrap" style="grid-template-columns:1fr"><div><div class="kicker">Teacher dashboard</div><h1>Class progress</h1>
      <p class="lead">See who has done what, spot the lessons the class found hard, read students' answers and give feedback.</p></div></div></section>
      <section class="band"><div class="wrap">
        <div class="filters">
          <label>Class<select id="f-year">${C.years.map(y => `<option value="${y.id}" ${y.id === state.year ? "selected" : ""}>${esc(y.name)}</option>`).join("")}</select></label>
          <label>Book<select id="f-book"></select></label>
          <button class="btn sm ghost" data-act="reload">Refresh</button>
          <a class="btn sm" href="#weekly-${esc(state.year)}" data-weekly>Weekly report</a>
          <button class="btn sm ghost" data-act="backup" title="Download a copy of every student's records">Back up all records</button>
        </div>
        <p class="small muted dash-note" id="dash-note" role="status"></p>
        <div id="today"></div>
        <div id="assign"></div>
        <div id="dash"><p class="muted">Loading students…</p></div>
      </div></section></main>` + window.Views.foot();
    const fillBooks = () => { const y = C.years.find(x => x.id === state.year); if (!y.books.includes(state.book)) state.book = y.books[0]; $("#f-book").innerHTML = y.books.map(b => `<option value="${b}" ${b === state.book ? "selected" : ""}>${esc(C.books[b].short)}</option>`).join(""); };
    fillBooks();
    $("#f-year").onchange = e => { state.year = e.target.value; fillBooks(); load(); const w = $("[data-weekly]"); if (w) w.href = "#weekly-" + state.year; };
    $("#f-book").onchange = e => { state.book = e.target.value; draw(); };
    app.onclick = e => {
      if (e.target.closest("[data-act=reload]")) load();
      if (e.target.closest("[data-act=backup]")) backup(e.target.closest("[data-act=backup]"));
      const c = e.target.closest("[data-cell]"); if (c) { openWork(c.dataset.uid, c.dataset.cell); return; }
      if (e.target.closest("[data-act=newa]")) { state.form = !state.form; drawAssign(); }
      if (e.target.closest("[data-act=cancela]")) { state.form = false; drawAssign(); }
      if (e.target.closest("[data-act=savea]")) saveAssign();
      const rp = e.target.closest("[data-act=reply]");
      if (rp) { const uid = rp.dataset.uid, id = rp.dataset.qid, ta = app.querySelector(`[data-replybox="${CSS.escape(uid + "|" + id)}"]`), txt = (ta && ta.value || "").trim();
        if (!txt) return window.App.toast("Write a reply first.");
        rp.disabled = true; Promise.resolve(window.Store.feedback(uid, id, { feedback: txt })).then(() => { const row = state.data.find(r => r.s.uid === uid); if (row) row.items[id] = Object.assign({}, row.items[id], { feedback: txt, fbAt: Date.now() }); window.App.toast("Reply sent"); draw(); }).catch(() => { rp.disabled = false; window.App.toast("Couldn't send the reply. Try again."); }); }
      const del = e.target.closest("[data-dela]"); if (del) delAssign(del.dataset.dela);
      const op = e.target.closest("[data-opena]"); if (op) { state.open = state.open === op.dataset.opena ? null : op.dataset.opena; drawAssign(); }
    };
    load();
  }

  // ---------- Backup: every student, both years, all their work ----------
  async function backup(btn) {
    const V = window.Views, day = new Date().toISOString().slice(0, 10);
    btn.disabled = true; const label = btn.textContent; btn.textContent = "Backing up…";
    try {
      const studs = (await window.Store.students()).sort((a, b) => (a.year || "").localeCompare(b.year || "") || (a.name || "").localeCompare(b.name || ""));
      const failed = [], items = await Promise.all(studs.map(s => window.Store.itemsFor(s.uid).catch(() => { failed.push(s.name); return null; })));
      const assign = await window.Store.assignments(null, false);
      const full = { app: "IGCSE History", exportedAt: new Date().toISOString(), students: studs.map((s, i) => ({ profile: s, items: items[i] || {} })), assignments: assign };
      const dl = (name, data, type) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); };
      dl(`IGCSE History backup ${day}.json`, JSON.stringify(full, null, 1), "application/json");
      // spreadsheet summary
      const q = v => { v = v == null ? "" : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
      const books = C.years.flatMap(y => y.books);
      const head = ["Name", "Email", "Year", "Joined", "Last active"].concat(books.flatMap(b => [C.books[b].short + " lessons done", C.books[b].short + " average checkpoint %", C.books[b].short + " tests submitted"]));
      const rows = studs.map((s, i) => {
        const it = items[i] || {}, last = Math.max(0, ...Object.values(it).map(x => (x && x.updated) || 0));
        return [s.name, s.email, (C.years.find(y => y.id === s.year) || {}).name || s.year, s.created ? new Date(s.created).toLocaleDateString("en-GB") : "", last ? new Date(last).toLocaleString("en-GB") : ""].concat(books.flatMap(b => {
          const ls = V.bookLessons(b), ts = V.bookTests(b), ch = ls.map(l => (it[l.id] || {}).check).filter(c => c && c.done).map(c => c.score / c.total);
          return [ls.filter(l => (it[l.id] || {}).complete).length + " of " + ls.length, ch.length ? Math.round(ch.reduce((a, c) => a + c, 0) / ch.length * 100) : "", ts.filter(t => (it[t.id] || {}).submitted).length + " of " + ts.length];
        }));
      });
      dl(`IGCSE History summary ${day}.csv`, "\ufeff" + [head].concat(rows).map(r => r.map(q).join(",")).join("\r\n"), "text/csv");
      window.App.toast(failed.length ? `Backed up, but couldn't read: ${failed.join(", ")}` : `Backed up ${studs.length} student${studs.length === 1 ? "" : "s"}: two files downloaded.`);
    } catch (e) { window.App.toast("Backup failed: " + e.message); }
    btn.disabled = false; btn.textContent = label;
  }

  async function load() {
    $("#dash").innerHTML = `<p class="muted">Loading students…</p>`;
    try {
      const studs = (await window.Store.students()).filter(s => s.year === state.year).sort((a, b) => a.name.localeCompare(b.name));
      const failed = [];
      const items = await Promise.all(studs.map(s => window.Store.itemsFor(s.uid).catch(() => { failed.push(s.name); return {}; })));
      state.data = studs.map((s, i) => ({ s, items: items[i] }));
      let noAssign = false;
      state.assign = await window.Store.assignments(state.year, true).catch(() => { noAssign = true; return []; });
      if (!$("#dash")) return; // moved to another page while loading
      draw(); drawToday(); drawAssign();
      $("#dash-note").innerHTML = `Everything here is saved on the website automatically. Loaded at ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}.`
        + (failed.length ? `<br><b class="warn-t">Couldn't load the work of: ${esc(failed.join(", "))}. Press Refresh to try again.</b>` : "")
        + (noAssign ? `<br><b class="warn-t">Couldn't load assignments. The Firestore rules may need updating (see the README).</b>` : "");
    } catch (e) { if ($("#dash")) $("#dash").innerHTML = `<div class="fb bad">Couldn't load students: ${esc(e.message)}. Check the Firestore rules in the README.</div>`; }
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
    if (!d.length) { $("#dash").innerHTML = `<div class="callout"><h4>No students yet</h4><p>Students appear here once they create an account and choose ${esc(state.year === "y10" ? "Year 10" : "Year 11")}.${window.Store.mode === "demo" ? " In demo mode you only see accounts made on this device." : ""}</p></div>`; return; }
    if (!cs.length) { $("#dash").innerHTML = `<div class="callout"><h4>${esc(b.short)}: lessons coming soon</h4><p>Pick another book to see progress.</p></div>`; return; }
    const lessonCols = cs.filter(c => c.kind === "lesson");
    const doneCount = r => lessonCols.filter(c => r.items[c.id] && r.items[c.id].complete).length;
    const avgDone = Math.round(d.reduce((a, r) => a + doneCount(r), 0) / d.length / lessonCols.length * 100);
    const checks = d.flatMap(r => lessonCols.map(c => r.items[c.id]?.check).filter(x => x && x.done).map(x => x.score / x.total));
    const avgCheck = checks.length ? Math.round(checks.reduce((a, x) => a + x, 0) / checks.length * 100) : 0;
    const perLesson = lessonCols.map(c => { const xs = d.map(r => r.items[c.id]?.check).filter(x => x && x.done).map(x => x.score / x.total); const cf = d.map(r => r.items[c.id]?.conf).filter(Boolean); return { c, n: xs.length, avg: xs.length ? xs.reduce((a, x) => a + x, 0) / xs.length : null, conf: cf.length ? cf.reduce((a, x) => a + x, 0) / cf.length : null }; });
    const weak = perLesson.filter(p => p.n).sort((a, b) => a.avg - b.avg).slice(0, 4);
    const asks = d.flatMap(r => lessonCols.map(c => ({ who: r.s.name, l: c.label, q: r.items[c.id]?.ask, uid: r.s.uid, id: c.id })).filter(x => x.q && x.q.trim()));
    const toMark = d.flatMap(r => cs.concat(essays(state.book)).map(c => { const it = r.items[c.id]; const has = it && ((it.exam && it.exam.done) || (it.exam2 && it.exam2.done) || it.submitted || (c.kind === "essay" && it.done)); return has && !it.fbAt ? { who: r.s.name, l: c.label, uid: r.s.uid, id: c.id } : null; }).filter(Boolean));

    const helpQs = d.flatMap(r => Object.entries(r.items || {}).filter(([k, v]) => k.startsWith("ask-") && v && v.q).map(([k, v]) => ({ who: r.s.name, uid: r.s.uid, id: k, v }))).sort((a, b) => (!!a.v.feedback - !!b.v.feedback) || (b.v.at || 0) - (a.v.at || 0));
    const waitingQs = helpQs.filter(x => !x.v.feedback).length;
    $("#dash").innerHTML = `
      <div class="stats">
        <div class="stat"><div class="v">${d.length}</div><div class="k">students in ${esc(state.year === "y10" ? "Year 10" : "Year 11")}</div></div>
        <div class="stat"><div class="v">${avgDone}%</div><div class="k">average lessons completed (${esc(b.short)})</div></div>
        <div class="stat"><div class="v">${avgCheck}%</div><div class="k">average checkpoint score</div></div>
        <div class="stat"><div class="v">${toMark.length}</div><div class="k">answers waiting for feedback</div></div>
      </div>
      <h2>Students</h2>
      <p class="small muted">Tap a student to open their full record: every lesson, score and answer, in both books.</p>
      <div class="stu-list">${d.map(r => { const y = C.years.find(x => x.id === state.year), la = lastActive(r.items);
        return `<a class="stu" href="#student-${esc(r.s.uid)}"><span class="stu-n"><b>${esc(r.s.name)}</b><small>Last active: ${ago(la)}</small></span>
          <span class="stu-b">${y.books.map(bk => { const ls = window.Views.bookLessons(bk), n = ls.filter(l => r.items[l.id]?.complete).length; return `<span><small>${esc(C.books[bk].short)}</small><i><u style="width:${ls.length ? n / ls.length * 100 : 0}%"></u></i><em>${n}/${ls.length}</em></span>`; }).join("")}</span><span class="stu-go" aria-hidden="true">→</span></a>`; }).join("")}</div>
      <h2 style="margin-top:34px">Progress grid: ${esc(b.short)}</h2>
      <div class="legend"><span><i style="background:var(--paper)"></i>Not started</span><span><i style="background:var(--warn-soft)"></i>In progress</span><span><i style="background:#f0c36a"></i>Done, under 60%</span><span><i style="background:#7cc79a"></i>Done, 60–79%</span><span><i style="background:var(--good)"></i>Done, 80%+</span><span><i style="outline:2px solid var(--accent);background:var(--paper)"></i>Feedback given</span><span>Numbers are checkpoint %. Click a cell to see the work.</span></div>
      <div class="scroll"><table class="grid-tbl"><thead><tr><th>Student</th><th>Done</th>${cs.map(c => `<th class="rot" title="${esc(c.label)}">${esc(c.label.length > 26 ? c.label.slice(0, 25) + "…" : c.label)}</th>`).join("")}</tr></thead>
      <tbody>${d.map(r => `<tr><th><a href="#student-${esc(r.s.uid)}">${esc(r.s.name)}</a></th><td class="small">${doneCount(r)}/${lessonCols.length}</td>${cs.map(c => { const [lv, t] = level(r.items[c.id], c.kind); return `<td><button class="cell c${lv} ${r.items[c.id]?.fbAt ? "fbk" : ""}" data-uid="${esc(r.s.uid)}" data-cell="${esc(c.id)}" title="${esc(r.s.name + " · " + c.label)}">${esc(t)}</button></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
      <div class="grid2" style="margin-top:30px">
        <div class="box"><h4>Lessons the class found hardest</h4>${weak.length ? weak.map(p => `<p><b>${esc(p.c.label)}</b><br><span class="small muted">Checkpoint ${Math.round(p.avg * 100)}% · ${p.n} students${p.conf ? " · confidence " + p.conf.toFixed(1) + "/4" : ""}</span></p>`).join("") : `<p class="muted small">No checkpoint results yet.</p>`}</div>
        <div class="box"><h4>Waiting for your feedback</h4>${toMark.length ? toMark.slice(0, 12).map(x => `<p><button class="btn sm ghost" data-uid="${esc(x.uid)}" data-cell="${esc(x.id)}">Mark</button> ${esc(x.who)} · <span class="small">${esc(x.l)}</span></p>`).join("") : `<p class="muted small">All caught up.</p>`}</div>
        <div class="box"><h4>Questions students want to ask in class</h4>${asks.length ? asks.slice(0, 12).map(a => `<p><b>${esc(a.who)}</b> <span class="small muted">(${esc(a.l)})</span><br>${esc(a.q)}</p>`).join("") : `<p class="muted small">None yet.</p>`}</div>
      </div>
      <div class="box hq" style="margin-top:26px"><h4>Questions sent with “Ask my teacher” ${waitingQs ? `<span class="pill">${waitingQs} waiting</span>` : ""}</h4>
        <p class="small muted">Students send these from the Ask helper when it can't find an answer. Your reply appears in their Ask panel and on their progress page.</p>
        ${helpQs.length ? helpQs.slice(0, 40).map(x => { const L = x.v.lesson && window.LESSONS[x.v.lesson]; return `<div class="hq-item ${x.v.feedback ? "done" : ""}"><p><b>${esc(x.who)}</b> <span class="small muted">${L ? "· Lesson " + L.ch + "." + L.n + " " + esc(L.title) : ""}${x.v.at ? " · " + new Date(x.v.at).toLocaleDateString() : ""}</span></p><p class="hq-q">${esc(x.v.q)}</p>
          <textarea class="inp" rows="2" data-replybox="${esc(x.uid)}|${esc(x.id)}" placeholder="Write a reply…">${esc(x.v.feedback || "")}</textarea><button class="btn sm" data-act="reply" data-uid="${esc(x.uid)}" data-qid="${esc(x.id)}">${x.v.feedback ? "Update reply" : "Send reply"}</button></div>`; }).join("") : `<p class="muted small">No questions yet.</p>`}
      </div>`;
  }

  // ---------- everything a student wrote or chose, for one item ----------
  const essays = book => C.books[book].chapters.filter(c => window.CHAPTERS[book + "-" + c.n]).map(c => ({ id: "ko-" + book + "-" + c.n, label: "Chapter " + c.n + " enquiry essay", kind: "essay" }));
  const words = t => (t || "").trim() ? t.trim().split(/\s+/).length : 0;
  const when = ts => ts ? new Date(ts).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "–";
  const said = t => `<p class="w-said">${esc(t)}</p>`;
  const CONF = ["Lost", "Unsure", "Getting there", "Confident"];
  const mk = ok => ok ? `<b class="w-ok">✓</b>` : `<b class="w-no">✗</b>`;
  function info(id) {
    const L = window.LESSONS[id], T = window.TESTS[id], m = id.match(/^ko-([a-z]+)-(\d+)$/), K = m && window.CHAPTERS[m[1] + "-" + m[2]];
    if (L) return { L, title: `Lesson ${L.ch}.${L.n}: ${L.title}` };
    if (T) return { T, title: T.title };
    if (K) return { K, title: `Chapter ${m[2]} enquiry essay (${C.books[m[1]].short})` };
    return null;
  }
  function actBody(a, s) {
    const num = v => v === undefined || v === null || v === "" ? null : +v;
    let b = "";
    if (s.place) { const xs = a.items.map((it, i) => ({ it, at: num(s.place[i]) })).filter(x => x.at !== null && x.at >= 0); b += xs.map(x => `<li>${mk(x.at === x.it[1])} ${inline(x.it[0])} <span class="muted">→ ${esc(a.buckets[x.at])}</span></li>`).join(""); b = b && `<ul class="w-list">${b}</ul>`; }
    if (s.pick) { const xs = a.pairs.map((p, i) => ({ p, i, at: num(s.pick[i]) })).filter(x => x.at !== null && a.pairs[x.at]); if (xs.length) b += `<ul class="w-list">${xs.map(x => `<li>${mk(x.at === x.i)} <b>${esc(x.p[0])}</b> <span class="muted">→ ${esc(a.pairs[x.at][1])}</span></li>`).join("")}</ul>`; }
    if (a.t === "order" && Array.isArray(s.got)) b += `<p class="small">${s.done ? "✓ Timeline completed" : `${s.got.length} of ${a.items.length} events placed`}${s.tries ? ` · ${s.tries} wrong ${s.tries === 1 ? "try" : "tries"}` : ""}</p>`;
    if (s.seq) b += `<ol class="w-list">${s.seq.filter(i => a.items[i] !== undefined).map((i, pos) => `<li>${a.t === "order" && s.done ? mk(i === pos) + " " : ""}${inline(a.items[i])}</li>`).join("")}</ol>`;
    if (s.why) b += `<p class="small"><b>Reason</b></p>${said(s.why)}`;
    if (s.cells) b += Object.entries(s.cells).filter(([, v]) => v && v.trim()).map(([k, v]) => { const [r, c] = k.split("_"); return `<p class="small"><b>${inline(a.rows[r] || "")} · ${esc(a.cols[c] || "")}</b></p>${said(v)}`; }).join("");
    if (s.ans && a.qs) b += a.qs.map((q, i) => s.ans[i] && String(s.ans[i]).trim() ? `<p class="small"><b>${i + 1}. ${inline(q.q)}</b></p>${said(s.ans[i])}` : "").join("");
    if (s.notes) b += `<p class="small"><b>Mark and comments on the weak answer</b></p>${said(s.notes)}`;
    if (s.text && s.text.trim()) b += `${a.t === "improve" ? `<p class="small"><b>Improved answer</b></p>` : a.prompt ? `<p class="small"><b>${inline(a.prompt)}</b></p>` : ""}${said(s.text)}<p class="small muted">${words(s.text)} words</p>`;
    if (s.total) b += `<p class="small"><b>Score: ${s.score}/${s.total}</b></p>`;
    return b;
  }
  function quizBody(qs, q, name) {
    if (!q || !q.ans || !Object.keys(q.ans).length) return `<p><b>${name}:</b> not started</p>`;
    const extra = q.first !== undefined && q.best !== undefined && q.best !== q.first ? ` · first try ${q.first}, best ${q.best}` : "";
    return `<details class="reveal"><summary>${name}: ${q.done ? `${q.score}/${q.total}${extra}` : `in progress${q.best ? `, best so far ${q.best}/${q.total}` : ""}`}. See each answer</summary><ul class="w-list">${qs.map((x, i) => { const g = q.ans[i]; if (g === undefined) return ""; const ok = g === x.a; return `<li>${mk(ok)} ${inline(x.q)}<br><span class="muted">Chose: ${inline(x.o[g] || "")}${ok ? "" : ` · Right answer: ${inline(x.o[x.a])}`}</span></li>`; }).join("")}</ul></details>`;
  }
  function openWork(uid, id) {
    const row = state.data && state.data.find(r => r.s.uid === uid), I = info(id); if (!row || !I) return;
    const rec = row.items[id] || {}, { L, T, K } = I;
    const m = $("#modal");
    const exams = L ? [[L.exam, rec.exam]].concat(L.exam2 ? [[L.exam2, rec.exam2]] : []) : T ? T.exams.map((x, i) => [x, (rec.exams || {})[i]]) : [];
    const acts = L ? (L.do || []).map((a, i) => { const s = (rec.act || {})[i], t = a.title || "Activity " + (i + 1); return s ? `<div class="box w-box"><h4>${esc(t)}</h4>${actBody(a, s) || `<p class="small muted">Opened, nothing written yet.</p>`}</div>` : `<p class="muted small">${esc(t)}: not attempted</p>`; }).join("") : "";
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="Student work"><button class="x" data-close aria-label="Close">×</button>
      <div class="kicker muted">${esc(row.s.name)}</div><h2>${esc(I.title)}</h2>
      <p class="small muted">${Object.keys(rec).length ? `Last worked on ${when(rec.updated)}${rec.completedAt ? ` · Completed ${when(rec.completedAt)}` : ""}${rec.submittedAt ? ` · Submitted ${when(rec.submittedAt)}` : ""}` : "Not started yet."}</p>
      ${L ? `<p><b>Status:</b> ${rec.complete ? "Complete" : Object.keys(rec).length ? "In progress" : "Not started"} · <b>Confidence:</b> ${rec.conf ? CONF[rec.conf - 1] : "–"}${rec.donow && rec.donow.total ? ` · <b>Do Now:</b> ${rec.donow.score}/${rec.donow.total}` : ""}</p>
        <p class="small"><b>First answer to the essential question</b></p>${rec.eq1 ? said(rec.eq1) : `<p class="muted small">Not answered.</p>`}
        <p class="small"><b>Final answer to the essential question</b></p>${rec.eq2 ? said(rec.eq2) : `<p class="muted small">Not answered.</p>`}
        ${quizBody(L.check || [], rec.check, "Checkpoint")}
        ${rec.ask ? `<p class="small"><b>Question for class</b></p>${said(rec.ask)}` : ""}<h3>Activities</h3>${acts}` : ""}
      ${T && T.qs.length ? quizBody(T.qs, rec.quiz, "Quick-fire questions") : ""}
      ${K ? `<p class="small"><b>${esc(K.enquiry.q)}</b></p>${rec.text ? said(rec.text) + `<p class="small muted">${words(rec.text)} words</p>` : `<p class="muted small">Not answered.</p>`}` : ""}
      ${exams.length ? `<h3>Exam answers</h3>${exams.map(([x, s]) => `<div class="box w-box"><p class="small"><b>${inline(x.q)}</b></p>${s && s.text ? `${said(s.text)}<p class="small muted">Self-mark: ${s.self != null ? s.self + "/" + s.max : "–"} · ${words(s.text)} words</p>` : `<p class="muted small">Not answered.</p>`}</div>`).join("")}` : ""}
      <h3>Your feedback</h3>
      <label class="f">Mark or grade (optional)<input id="fb-mark" class="inp" value="${esc(rec.mark || "")}" placeholder="e.g. 11/16 or Level 3"></label>
      <label class="f" style="margin-top:10px">Comment<textarea id="fb-text" placeholder="What went well… Even better if…">${esc(rec.feedback || "")}</textarea></label>
      <div style="display:flex;gap:10px;margin-top:12px"><button class="btn" data-savefb>Save feedback</button><button class="btn ghost" data-close>Close</button></div></div>`;
    m.hidden = false;
    m.onclick = async e => {
      if (e.target === m || e.target.closest("[data-close]")) { m.hidden = true; return; }
      if (e.target.closest("[data-savefb]")) {
        const fb = { feedback: $("#fb-text").value, mark: $("#fb-mark").value };
        try { await window.Store.feedback(uid, id, fb); Object.assign(rec, fb, { fbAt: Date.now() }); row.items[id] = rec; m.hidden = true; window.App.toast("Feedback saved. The student will see it."); $("#dash") ? draw() : drawRecord(row); }
        catch (er) { window.App.toast("Couldn't save: " + er.message); }
      }
    };
  }

  // ---------- one student's full record ----------
  async function student(app, uid) {
    if (!window.Store.isTeacher()) { location.hash = "#home"; return; }
    document.body.dataset.book = "";
    app.innerHTML = window.Views.topbar([["Teacher dashboard", "#teacher"], ["Student record"]]) + `<main><div id="rec"><div class="wrap" style="padding:40px 0"><p class="muted">Loading record…</p></div></div></main>` + window.Views.foot();
    app.onclick = e => {
      const c = e.target.closest("[data-cell]"); if (c) openWork(c.dataset.uid, c.dataset.cell);
      if (e.target.closest("[data-act=reload]")) student(app, uid);
    };
    try {
      const s = ((state.data || []).find(r => r.s.uid === uid) || {}).s || (await window.Store.students()).find(x => x.uid === uid);
      if (!s) throw new Error("This student wasn't found");
      const row = { s, items: await window.Store.itemsFor(uid) };
      const assign = await window.Store.assignments(s.year);
      if (!$("#rec") || location.hash !== "#student-" + uid) return;
      state.year = s.year; state.data = (state.data || []).filter(r => r.s.uid !== uid && r.s.year === s.year).concat(row); state.assign = assign;
      drawRecord(row);
    } catch (e) { if ($("#rec")) $("#rec").innerHTML = `<div class="wrap" style="padding:40px 0"><div class="fb bad">Couldn't load this record: ${esc(e.message)}.</div><p><a class="btn ghost" href="#teacher">← Dashboard</a></p></div>`; }
  }
  function drawRecord(r) {
    const it = r.items, y = C.years.find(x => x.id === r.s.year), V = window.Views;
    const all = y.books.flatMap(b => V.bookLessons(b)), done = all.filter(l => it[l.id]?.complete).length;
    const ch = all.map(l => it[l.id]?.check).filter(x => x && x.done).map(x => x.score / x.total);
    const open = id => `data-uid="${esc(r.s.uid)}" data-cell="${esc(id)}"`;
    const recent = Object.entries(it).filter(([k, x]) => x.updated && info(k) && V.inYear(k, r.s.year, x)).sort((a, b) => b[1].updated - a[1].updated).slice(0, 10);
    const qs = Object.entries(it).filter(([k, v]) => k.startsWith("ask-") && v.q).sort((a, b) => (b[1].at || 0) - (a[1].at || 0));
    const line = (id, label, kind) => { const x = it[id] || {}, any = Object.keys(x).length, q = kind === "test" ? x.quiz : x.check, fin = kind === "essay" ? x.done : kind === "test" ? x.submitted || (x.quiz && x.quiz.done) : x.complete;
      const bits = [q && q.done ? `${kind === "test" ? "Quiz" : "Checkpoint"} ${q.score}/${q.total}` : "", kind === "essay" && x.text ? words(x.text) + " words" : "", x.exam && x.exam.text || x.exam2 && x.exam2.text || x.exams ? "exam answer" : "", x.conf ? CONF[x.conf - 1] : "", x.mark ? "Your mark: " + x.mark : x.fbAt ? "feedback given" : ""].filter(Boolean).join(" · ");
      return `<button class="rec-row" ${open(id)}><span class="rec-t"><b>${esc(label)}</b><small>${any ? esc(bits || "Opened") + " · " + when(x.updated || x.fbAt) : "No work yet"}</small></span><span class="tag ${fin ? "s-done" : any ? "s-started" : "s-none"}">${fin ? "Done" : any ? "Started" : "Not started"}</span></button>`; };
    $("#rec").innerHTML = `<section class="hero tx" style="padding-bottom:26px"><div class="wrap" style="grid-template-columns:1fr"><div><div class="kicker">${esc(y.name)} · Student record</div><h1>${esc(r.s.name)}</h1>
      <p class="lead">${esc(r.s.email || "")}<br>Joined ${r.s.created ? new Date(r.s.created).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "–"} · Last active ${ago(lastActive(it))}</p></div></div></section>
      <section class="band"><div class="wrap">
      <div class="filters"><a class="btn sm ghost" href="#teacher">← All students</a><button class="btn sm ghost" data-act="reload">Refresh</button><a class="btn sm" href="#card-${esc(r.s.uid)}">Report card for parents</a></div>
      <div class="stats"><div class="stat"><div class="v">${done}/${all.length}</div><div class="k">lessons completed</div></div>
        <div class="stat"><div class="v">${ch.length ? Math.round(ch.reduce((a, x) => a + x, 0) / ch.length * 100) + "%" : "–"}</div><div class="k">average checkpoint score</div></div>
        <div class="stat"><div class="v">${Object.entries(it).filter(([k, x]) => (x.feedback || x.mark) && V.inYear(k, r.s.year, x)).length}</div><div class="k">pieces of feedback from you</div></div></div>
      ${state.assign.length ? `<h2>Assignments</h2><div class="rec-list">${state.assign.map(a => { const s = statusFor(r, a), t = V.assignTitle(a); return `<button class="rec-row" ${open(a.item)}><span class="rec-t"><b>${esc(t.title)}</b><small>${esc(t.book)} · Due ${esc(V.fmtDue(a.due))}${s.at ? " · Handed in " + when(s.at) : ""}</small></span><span class="tag s-${s.k}">${esc(s.t)}</span></button>`; }).join("")}</div>` : ""}
      <h2>Latest work</h2>${recent.length ? `<div class="rec-list">${recent.map(([k, x]) => `<button class="rec-row" ${open(k)}><span class="rec-t"><b>${esc(info(k).title)}</b><small>${when(x.updated)}</small></span><span class="rec-go" aria-hidden="true">→</span></button>`).join("")}</div>` : `<p class="muted">No work yet.</p>`}
      ${y.books.map(b => { const ls = V.bookLessons(b), n = ls.filter(l => it[l.id]?.complete).length; return `<h2>${esc(C.books[b].short)} <small class="muted">${n}/${ls.length} lessons</small></h2>${C.books[b].chapters.map(c => { const cl = ls.filter(l => l.ch === c.n), ct = V.bookTests(b).filter(t => t.ch === c.n), es = essays(b).filter(e => e.id.endsWith("-" + c.n)), ids = cl.concat(ct, es).map(x => x.id), some = ids.some(i => it[i]);
        return `<details class="rec-ch" ${some ? "open" : ""}><summary><b>Chapter ${c.n}: ${esc(c.title)}</b><small>${cl.filter(l => it[l.id]?.complete).length}/${cl.length}</small></summary><div class="rec-list">${cl.map(l => line(l.id, `${l.ch}.${l.n} ${l.title}`, "lesson")).join("")}${ct.map(t => line(t.id, t.title, "test")).join("")}${es.map(e => line(e.id, e.label, "essay")).join("")}</div></details>`; }).join("")}${V.bookTests(b).filter(t => !t.ch).map(t => `<div class="rec-list">${line(t.id, t.title, "test")}</div>`).join("")}`; }).join("")}
      ${qs.length ? `<h2>Questions sent to you</h2>${qs.map(([, v]) => `<div class="box w-box"><p><b>${esc(v.q)}</b></p>${v.feedback ? `<p class="small">Your reply: ${esc(v.feedback)}</p>` : `<p class="small muted">Waiting for your reply on the dashboard.</p>`}</div>`).join("")}` : ""}
      </div></section>`;
  }


  // ---------- daily activity ----------
  const lastActive = items => Math.max(0, ...Object.values(items || {}).map(x => x.updated || 0));
  const ago = ts => { if (!ts) return "never"; const d = Math.floor((Date.now() - ts) / 864e5); if (d <= 0) { const h = Math.floor((Date.now() - ts) / 36e5); return h <= 0 ? "just now" : h + " h ago"; } return d === 1 ? "yesterday" : d + " days ago"; };
  function drawToday() {
    const d = state.data || [], box = $("#today"); if (!box) return;
    if (!d.length) { box.innerHTML = ""; return; }
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const rows = d.map(r => { const la = lastActive(r.items); const today = Object.entries(r.items).filter(([k, x]) => (x.updated || 0) >= start.getTime() && window.Views.inYear(k, r.s.year, x));
      const doneToday = Object.entries(r.items).filter(([k, x]) => (x.completedAt || 0) >= start.getTime() && window.Views.inYear(k, r.s.year, x)).length; return { r, la, today: today.length, doneToday }; });
    const active = rows.filter(x => x.la >= start.getTime()).sort((a, b) => b.la - a.la);
    const idle = rows.filter(x => x.la < Date.now() - 7 * 864e5).sort((a, b) => a.la - b.la);
    box.innerHTML = `<div class="today"><div class="box"><h4>Active today <span class="pill">${active.length}/${d.length}</span></h4>${active.length ? active.map(x => `<p><b>${esc(x.r.s.name)}</b> <span class="small muted">· ${ago(x.la)} · ${x.today} item${x.today === 1 ? "" : "s"} worked on${x.doneToday ? ` · ${x.doneToday} completed` : ""}</span></p>`).join("") : `<p class="muted small">No one yet today.</p>`}</div>
      <div class="box"><h4>Not active for 7+ days <span class="pill warn">${idle.length}</span></h4>${idle.length ? idle.map(x => `<p><b>${esc(x.r.s.name)}</b> <span class="small muted">· last active ${ago(x.la)}</span></p>`).join("") : `<p class="muted small">Everyone has worked this week.</p>`}</div></div>`;
  }

  // ---------- assignments ----------
  const V2 = () => window.Views;
  function itemOptions() {
    const y = C.years.find(x => x.id === state.year);
    return y.books.map(b => `<optgroup label="${esc(C.books[b].short)}">${V2().bookLessons(b).map(l => `<option value="${esc(l.id)}">Lesson ${l.ch}.${l.n}: ${esc(l.title)}</option>`).join("")}${V2().bookTests(b).map(x => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("")}</optgroup>`).join("");
  }
  function statusFor(r, a) {
    const rec = r.items[a.item] || {}, done = V2().assignDone(rec, a);
    if (done) { const at = rec.completedAt || rec.updated || 0; const late = at && at > new Date(a.due + "T23:59:59").getTime(); return { k: late ? "late" : "done", t: late ? "Done late" : "Done", at }; }
    if (Object.keys(rec).length) return { k: "started", t: "Started" };
    return { k: V2().daysTo(a.due) < 0 ? "missing" : "none", t: V2().daysTo(a.due) < 0 ? "Missing" : "Not started" };
  }
  function drawAssign() {
    const box = $("#assign"); if (!box) return;
    const d = state.data || [], list = state.assign || [];
    const inWeek = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
    box.innerHTML = `<div class="asg"><div class="asg-head"><h2>Assignments</h2><button class="btn sm" data-act="newa">${state.form ? "Close" : "+ New assignment"}</button></div>
      ${state.form ? `<div class="box asg-form">
        <label class="f">Lesson or test<select id="a-item">${itemOptions()}</select></label>
        <label class="f">Due date<input type="date" id="a-due" value="${inWeek}"></label>
        <label class="f asg-note">Note for students (optional)<input id="a-note" placeholder="e.g. Finish the exam question too"></label>
        <div class="asg-btns"><button class="btn" data-act="savea">Set assignment</button><button class="btn ghost" data-act="cancela">Cancel</button></div></div>` : ""}
      ${list.length ? `<div class="asg-list">${list.map(a => { const t = V2().assignTitle(a); const st = d.map(r => ({ r, s: statusFor(r, a) }));
        const n = k => st.filter(x => k.includes(x.s.k)).length; const dn = V2().daysTo(a.due);
        return `<div class="asg-item ${dn < 0 ? "past" : ""}"><button class="asg-row" data-opena="${esc(a.id)}" aria-expanded="${state.open === a.id}">
          <span class="asg-due"><b>${esc(V2().fmtDue(a.due))}</b><small>${dn < 0 ? "closed" : dn === 0 ? "due today" : "in " + dn + " day" + (dn === 1 ? "" : "s")}</small></span>
          <span class="asg-t"><small>${esc(t.book)}</small><b>${esc(t.title)}</b>${a.note ? `<i>${esc(a.note)}</i>` : ""}</span>
          <span class="asg-bar" title="${n(["done", "late"])} of ${d.length} done"><i style="width:${d.length ? n(["done", "late"]) / d.length * 100 : 0}%"></i></span>
          <span class="asg-n"><b>${n(["done", "late"])}/${d.length}</b><small>done</small></span></button>
          ${state.open === a.id ? `<div class="asg-detail"><div class="asg-counts"><span class="s-done">${n(["done"])} on time</span><span class="s-late">${n(["late"])} late</span><span class="s-started">${n(["started"])} started</span><span class="s-none">${n(["none", "missing"])} not started</span></div>
            <table class="asg-tbl"><tbody>${st.sort((p, q) => ["missing", "none", "started", "late", "done"].indexOf(p.s.k) - ["missing", "none", "started", "late", "done"].indexOf(q.s.k)).map(x => `<tr><td>${esc(x.r.s.name)}</td><td><span class="tag s-${x.s.k}">${esc(x.s.t)}</span></td><td class="small muted">${x.s.at ? new Date(x.s.at).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : ""}</td><td><button class="btn sm ghost" data-uid="${esc(x.r.s.uid)}" data-cell="${esc(a.item)}">View work</button></td></tr>`).join("")}</tbody></table>
            <button class="btn sm ghost" data-dela="${esc(a.id)}">Delete assignment</button></div>` : ""}</div>`; }).join("")}</div>`
        : (state.form ? "" : `<p class="muted">No assignments yet for ${esc(state.year === "y10" ? "Year 10" : "Year 11")}. Set one and students will see it on their home page with the due date.</p>`)}</div>`;
  }
  async function saveAssign() {
    const item = $("#a-item").value, due = $("#a-due").value, note = $("#a-note").value.trim();
    if (!item || !due) { window.App.toast("Choose a lesson and a due date."); return; }
    try { const a = await window.Store.saveAssignment({ year: state.year, item, due, note, created: Date.now() }); state.assign.push(a); state.assign.sort((p, q) => p.due.localeCompare(q.due)); state.form = false; state.open = a.id; drawAssign(); window.App.toast("Assignment set. Students will see it on their home page."); }
    catch (e) { window.App.toast("Couldn't save: " + e.message + ". Have you updated the Firestore rules?"); }
  }
  async function delAssign(id) {
    if (!confirm("Delete this assignment? Students' work is kept.")) return;
    try { await window.Store.deleteAssignment(id); state.assign = state.assign.filter(a => a.id !== id); state.open = null; drawAssign(); }
    catch (e) { window.App.toast("Couldn't delete: " + e.message); }
  }

  window.Teacher = { dashboard, student };
})();
