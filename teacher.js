/* Teacher dashboard */
(function () {
  const { esc, paras } = window.V;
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
          <button class="btn sm ghost" data-act="csv">Export CSV</button>
        </div>
        <div id="today"></div>
        <div id="assign"></div>
        <div id="dash"><p class="muted">Loading students…</p></div>
      </div></section></main>` + window.Views.foot();
    const fillBooks = () => { const y = C.years.find(x => x.id === state.year); if (!y.books.includes(state.book)) state.book = y.books[0]; $("#f-book").innerHTML = y.books.map(b => `<option value="${b}" ${b === state.book ? "selected" : ""}>${esc(C.books[b].short)}</option>`).join(""); };
    fillBooks();
    $("#f-year").onchange = e => { state.year = e.target.value; fillBooks(); load(); };
    $("#f-book").onchange = e => { state.book = e.target.value; draw(); };
    app.onclick = e => {
      if (e.target.closest("[data-act=reload]")) load();
      if (e.target.closest("[data-act=csv]")) csv();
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

  async function load() {
    $("#dash").innerHTML = `<p class="muted">Loading students…</p>`;
    try {
      const studs = (await window.Store.students()).filter(s => s.year === state.year).sort((a, b) => a.name.localeCompare(b.name));
      const items = await Promise.all(studs.map(s => window.Store.itemsFor(s.uid).catch(() => ({}))));
      state.data = studs.map((s, i) => ({ s, items: items[i] }));
      state.assign = await window.Store.assignments(state.year);
      draw(); drawToday(); drawAssign();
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
    const toMark = d.flatMap(r => cs.map(c => { const it = r.items[c.id]; const has = it && ((it.exam && it.exam.done) || (it.exam2 && it.exam2.done) || it.submitted); return has && !it.fbAt ? { who: r.s.name, l: c.label, uid: r.s.uid, id: c.id } : null; }).filter(Boolean));

    const helpQs = d.flatMap(r => Object.entries(r.items || {}).filter(([k, v]) => k.startsWith("ask-") && v && v.q).map(([k, v]) => ({ who: r.s.name, uid: r.s.uid, id: k, v }))).sort((a, b) => (!!a.v.feedback - !!b.v.feedback) || (b.v.at || 0) - (a.v.at || 0));
    const waitingQs = helpQs.filter(x => !x.v.feedback).length;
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
      </div>
      <div class="box hq" style="margin-top:26px"><h4>Questions sent with “Ask my teacher” ${waitingQs ? `<span class="pill">${waitingQs} waiting</span>` : ""}</h4>
        <p class="small muted">Students send these from the Ask helper when it can't find an answer. Your reply appears in their Ask panel and on their progress page.</p>
        ${helpQs.length ? helpQs.slice(0, 40).map(x => { const L = x.v.lesson && window.LESSONS[x.v.lesson]; return `<div class="hq-item ${x.v.feedback ? "done" : ""}"><p><b>${esc(x.who)}</b> <span class="small muted">${L ? "· Lesson " + L.ch + "." + L.n + " " + esc(L.title) : ""}${x.v.at ? " · " + new Date(x.v.at).toLocaleDateString() : ""}</span></p><p class="hq-q">${esc(x.v.q)}</p>
          <textarea class="inp" rows="2" data-replybox="${esc(x.uid)}|${esc(x.id)}" placeholder="Write a reply…">${esc(x.v.feedback || "")}</textarea><button class="btn sm" data-act="reply" data-uid="${esc(x.uid)}" data-qid="${esc(x.id)}">${x.v.feedback ? "Update reply" : "Send reply"}</button></div>`; }).join("") : `<p class="muted small">No questions yet.</p>`}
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


  // ---------- daily activity ----------
  const lastActive = items => Math.max(0, ...Object.values(items || {}).map(x => x.updated || 0));
  const ago = ts => { if (!ts) return "never"; const d = Math.floor((Date.now() - ts) / 864e5); if (d <= 0) { const h = Math.floor((Date.now() - ts) / 36e5); return h <= 0 ? "just now" : h + " h ago"; } return d === 1 ? "yesterday" : d + " days ago"; };
  function drawToday() {
    const d = state.data || [], box = $("#today"); if (!box) return;
    if (!d.length) { box.innerHTML = ""; return; }
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const rows = d.map(r => { const la = lastActive(r.items); const today = Object.values(r.items).filter(x => (x.updated || 0) >= start.getTime());
      const doneToday = Object.entries(r.items).filter(([, x]) => (x.completedAt || 0) >= start.getTime()).length; return { r, la, today: today.length, doneToday }; });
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

  function csv() {
    const d = state.data || [], cs = cols();
    const head = ["Student", "Email", "Last active", ...cs.map(c => c.label)];
    const lines = [head, ...d.map(r => [r.s.name, r.s.email, lastActive(r.items) ? new Date(lastActive(r.items)).toLocaleString("en-GB") : "never", ...cs.map(c => { const it = r.items[c.id]; if (!it) return ""; const q = c.kind === "test" ? it.quiz : it.check; return (it.complete ? "done" : "started") + (q && q.done ? " " + q.score + "/" + q.total : ""); })])];
    const text = lines.map(l => l.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    try { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" })); a.download = `progress-${state.year}-${state.book}.csv`; a.click(); } catch {}
    try { navigator.clipboard.writeText(text).then(() => window.App.toast("CSV downloaded and copied to clipboard.")).catch(() => window.App.toast("CSV downloaded.")); } catch { window.App.toast("CSV downloaded."); }
  }

  window.Teacher = { dashboard };
})();
