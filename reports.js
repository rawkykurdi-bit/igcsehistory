/* Teacher reports: a weekly class report (#weekly-y10 / #weekly-y11) and a printable
   progress report card for parents (#card-<uid>). Both are built from the same saved work
   the dashboard uses; nothing extra needs setting up. */
(function () {
  const { esc, inline } = window.V;
  const C = window.COURSE;
  const V = () => window.Views;
  const DAY = 864e5;
  const CONF = ["Lost", "Unsure", "Getting there", "Confident"];
  const fmt = t => t ? new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "–";
  const long = t => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const pct = xs => xs.length ? Math.round(xs.reduce((a, x) => a + x, 0) / xs.length * 100) : null;
  const last = it => Math.max(0, ...Object.values(it || {}).map(x => (x && x.updated) || 0));
  const strip = s => (s || "").replace(/<[^>]+>/g, "").replace(/\*\*/g, "");

  async function loadYear(year) {
    const studs = (await window.Store.students()).filter(s => s.year === year).sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    const items = await Promise.all(studs.map(s => window.Store.itemsFor(s.uid).catch(() => ({}))));
    const assign = await window.Store.assignments(year, false);
    return { rows: studs.map((s, i) => ({ s, it: items[i] || {} })), assign };
  }
  function bookNums(it, bid) {
    const ls = V().bookLessons(bid), ts = V().bookTests(bid);
    const done = ls.filter(l => (it[l.id] || {}).complete).length;
    const checks = ls.map(l => (it[l.id] || {}).check).filter(c => c && c.done).map(c => c.score / c.total);
    const tests = ts.map(t => ({ t, q: (it[t.id] || {}).quiz })).filter(x => x.q && x.q.done);
    const conf = ls.map(l => (it[l.id] || {}).conf).filter(Boolean);
    return { ls, ts, done, avg: pct(checks), tests, conf };
  }
  function assignStatus(it, a) {
    const rec = it[a.item] || {}, done = V().assignDone(rec, a);
    if (done) { const at = rec.completedAt || rec.updated || 0; return at && at > new Date(a.due + "T23:59:59").getTime() ? "late" : "done"; }
    return V().daysTo(a.due) < 0 ? "missing" : Object.keys(rec).length ? "started" : "none";
  }

  // ---------------- Weekly class report ----------------
  async function weekly(app, year) {
    if (!window.Store.isTeacher()) { location.hash = "#home"; return; }
    document.body.dataset.book = "";
    const y = C.years.find(z => z.id === year) || C.years[0];
    app.innerHTML = V().topbar([["Teacher dashboard", "#teacher"], ["Weekly report"]]) + `<main class="rp">
      <section class="pgh rp-h"><div class="wrap"><div class="pgh-kick">${esc(y.name)}<span></span>Weekly class report</div>
        <h1>This <em>week</em></h1><p>${fmt(Date.now() - 6 * DAY)} to ${fmt(Date.now())}: who has been working, who needs a nudge, and what the class found hardest.</p>
        <div class="rp-tools no-print">${C.years.map(z => `<a class="fc-tabs-a${z.id === y.id ? " on" : ""}" href="#weekly-${esc(z.id)}">${esc(z.name)}</a>`).join("")}<button class="hbtn ghost" data-rpprint>Print or save as PDF</button></div></div></section>
      <section class="band"><div class="wrap" id="rpbox"><p class="muted">Loading the class…</p></div></section></main>` + V().foot();
    app.onclick = e => { if (e.target.closest("[data-rpprint]")) window.print(); };
    let data;
    try { data = await loadYear(y.id); } catch (e) { app.querySelector("#rpbox").innerHTML = `<div class="fb bad">Couldn't load the class: ${esc(e.message)}</div>`; return; }
    const box = app.querySelector("#rpbox"); if (!box) return;
    const { rows, assign } = data, since = Date.now() - 7 * DAY;
    if (!rows.length) { box.innerHTML = `<div class="callout"><h4>No students in ${esc(y.name)} yet</h4><p>The report fills in once students sign up and start working.</p></div>`; return; }
    const inY = (k, v) => V().inYear(k, y.id, v);
    const per = rows.map(r => {
      const it = r.it, week = Object.entries(it).filter(([k, x]) => x && inY(k, x));
      const done = week.filter(([k, x]) => (x.completedAt || 0) >= since && window.LESSONS[k]).length;
      const checks = week.filter(([k, x]) => x.check && x.check.done && (x.updated || 0) >= since).map(([, x]) => x.check.score / x.check.total);
      const allChecks = week.filter(([, x]) => x.check && x.check.done).map(([, x]) => x.check.score / x.check.total);
      const missing = assign.filter(a => assignStatus(it, a) === "missing");
      return { r, la: last(it), done, wk: pct(checks), avg: pct(allChecks), missing, active: week.some(([, x]) => (x.updated || 0) >= since) };
    });
    const active = per.filter(p => p.active), idle = per.filter(p => !p.active);
    const lessonsWeek = per.reduce((a, p) => a + p.done, 0);
    const weekChecks = rows.flatMap(r => Object.entries(r.it).filter(([k, x]) => x && x.check && x.check.done && (x.updated || 0) >= since && inY(k, x)).map(([, x]) => x.check.score / x.check.total));
    const low = per.filter(p => p.avg != null && p.avg < 50);
    const stars = per.filter(p => p.done > 0).sort((a, b) => b.done - a.done).slice(0, 5);
    // hardest checkpoint questions
    const qstat = {};
    for (const r of rows) for (const [k, x] of Object.entries(r.it)) {
      const L = window.LESSONS[k]; if (!L || !x.check || !x.check.ans || !inY(k, x)) continue;
      for (const [qi, a] of Object.entries(x.check.ans)) {
        const q = (L.check || [])[qi]; if (!q) continue;
        const key = k + "#" + qi, s = qstat[key] || (qstat[key] = { L, q, n: 0, wrong: 0, picks: {} });
        s.n++; if (a !== q.a) { s.wrong++; s.picks[a] = (s.picks[a] || 0) + 1; }
      }
    }
    const hard = Object.values(qstat).filter(s => s.n >= 2 && s.wrong).sort((a, b) => b.wrong / b.n - a.wrong / a.n || b.n - a.n).slice(0, 8);
    const waiting = rows.flatMap(r => Object.entries(r.it).filter(([k, v]) => k.startsWith("ask-") && v && v.q && !v.feedback).map(([k, v]) => ({ who: r.s.name, uid: r.s.uid, v })));
    const due = assign.filter(a => V().daysTo(a.due) >= -7);
    box.innerHTML = `
      <div class="stats rp-stats">
        <div class="stat"><div class="v">${active.length}<small>/${rows.length}</small></div><div class="k">students active this week</div></div>
        <div class="stat"><div class="v">${lessonsWeek}</div><div class="k">lessons completed this week</div></div>
        <div class="stat"><div class="v">${weekChecks.length ? pct(weekChecks) + "%" : "–"}</div><div class="k">average checkpoint score this week</div></div>
        <div class="stat"><div class="v">${waiting.length}</div><div class="k">questions waiting for your reply</div></div></div>
      <div class="rp-cols">
        <div class="rp-card warn"><h3>Needs a nudge</h3>
          ${idle.length ? `<p class="rp-sub">No work at all this week</p><ul>${idle.map(p => `<li><a href="#student-${esc(p.r.s.uid)}">${esc(p.r.s.name)}</a><span>last active ${p.la ? fmt(p.la) : "never"}</span></li>`).join("")}</ul>` : `<p class="muted">Everyone did some work this week.</p>`}
          ${low.length ? `<p class="rp-sub">Average checkpoint below 50%</p><ul>${low.map(p => `<li><a href="#student-${esc(p.r.s.uid)}">${esc(p.r.s.name)}</a><span>${p.avg}%</span></li>`).join("")}</ul>` : ""}
          ${per.some(p => p.missing.length) ? `<p class="rp-sub">Missing assignments</p><ul>${per.filter(p => p.missing.length).map(p => `<li><a href="#student-${esc(p.r.s.uid)}">${esc(p.r.s.name)}</a><span>${p.missing.length} missing</span></li>`).join("")}</ul>` : ""}
        </div>
        <div class="rp-card good"><h3>Working hard</h3>
          ${stars.length ? `<p class="rp-sub">Most lessons completed this week</p><ul>${stars.map(p => `<li><a href="#student-${esc(p.r.s.uid)}">${esc(p.r.s.name)}</a><span>${p.done} lesson${p.done === 1 ? "" : "s"}${p.wk != null ? ` · ${p.wk}%` : ""}</span></li>`).join("")}</ul>` : `<p class="muted">No lessons completed this week yet.</p>`}
        </div>
      </div>
      <h2>What the class found hardest</h2>
      ${hard.length ? `<p class="muted small">Checkpoint questions most often answered wrongly (at least two attempts). Worth going over in class.</p><div class="rp-hard">${hard.map(s => {
        const top = Object.entries(s.picks).sort((a, b) => b[1] - a[1])[0];
        return `<div class="rp-q"><div class="rp-qtop"><b>${Math.round(s.wrong / s.n * 100)}%</b><span>wrong · ${s.wrong} of ${s.n}</span></div>
          <p class="rp-qq">${inline(s.q.q)}</p>
          <p class="small">Right answer: <b>${inline(s.q.o[s.q.a])}</b>${top ? ` · Most common wrong answer: <i>${inline(s.q.o[top[0]] || "")}</i> (${top[1]})` : ""}</p>
          <p class="small muted">Lesson ${s.L.ch}.${s.L.n}: ${esc(s.L.title)}</p></div>`; }).join("")}</div>` : `<p class="muted">Not enough checkpoint answers yet to show patterns.</p>`}
      ${due.length ? `<h2>Assignments</h2><div class="scroll"><table class="tbl"><thead><tr><th>Assignment</th><th>Due</th><th>Done</th><th>Late</th><th>Missing</th><th>Not started</th></tr></thead><tbody>${due.map(a => {
        const st = rows.map(r => assignStatus(r.it, a)), c = k => st.filter(x => x === k).length;
        return `<tr><td>${esc(V().assignTitle(a).title)}</td><td>${esc(V().fmtDue(a.due))}</td><td>${c("done")}</td><td>${c("late")}</td><td>${c("missing")}</td><td>${c("none") + c("started")}</td></tr>`; }).join("")}</tbody></table></div>` : ""}
      ${waiting.length ? `<h2>Questions waiting for your reply</h2>${waiting.map(w => `<div class="box w-box"><p><b>${esc(w.v.q)}</b></p><p class="small muted">${esc(w.who)} · ${fmt(w.v.at)} · reply on the <a href="#teacher">dashboard</a></p></div>`).join("")}` : ""}
      <h2>Every student</h2>
      <div class="scroll"><table class="tbl"><thead><tr><th>Student</th><th>Last active</th><th>Lessons this week</th><th>Checkpoint this week</th><th>Overall checkpoint</th><th>Report card</th></tr></thead><tbody>
      ${per.map(p => `<tr><td><a href="#student-${esc(p.r.s.uid)}">${esc(p.r.s.name)}</a></td><td>${p.la ? fmt(p.la) : "never"}</td><td>${p.done}</td><td>${p.wk != null ? p.wk + "%" : "–"}</td><td>${p.avg != null ? p.avg + "%" : "–"}</td><td><a href="#card-${esc(p.r.s.uid)}">Open</a></td></tr>`).join("")}</tbody></table></div>`;
  }

  // ---------------- Parent report card ----------------
  async function card(app, uid) {
    if (!window.Store.isTeacher()) { location.hash = "#home"; return; }
    document.body.dataset.book = "";
    app.innerHTML = V().topbar([["Teacher dashboard", "#teacher"], ["Report card"]]) + `<main class="rc-main"><div class="wrap" id="rcbox"><p class="muted" style="padding:40px 0">Loading…</p></div></main>`;
    let s, it, assign;
    try {
      s = (await window.Store.students()).find(x => x.uid === uid); if (!s) throw new Error("Student not found");
      it = await window.Store.itemsFor(uid); assign = await window.Store.assignments(s.year, false);
    } catch (e) { app.querySelector("#rcbox").innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; return; }
    const y = C.years.find(z => z.id === s.year) || C.years[0];
    const ckey = "hx_rc_comment_" + uid;
    let comment = ""; try { comment = localStorage.getItem(ckey) || ""; } catch (e) {}
    const books = y.books.map(b => ({ b, n: bookNums(it, b) }));
    const allLs = books.reduce((a, x) => a + x.n.ls.length, 0), allDone = books.reduce((a, x) => a + x.n.done, 0);
    const allChecks = y.books.flatMap(b => V().bookLessons(b).map(l => (it[l.id] || {}).check).filter(c => c && c.done).map(c => c.score / c.total));
    const overall = pct(allChecks);
    const ast = assign.map(a => ({ a, s: assignStatus(it, a) })).filter(x => x.s !== "none" || V().daysTo(x.a.due) < 0);
    const la = last(it);
    // simple, honest strengths and next steps from the data
    const strengths = [], next = [];
    books.forEach(({ b, n }) => {
      if (n.avg != null && n.avg >= 75) strengths.push(`Strong understanding in ${C.books[b].short} (average checkpoint ${n.avg}%).`);
      if (n.ls.length && n.done / n.ls.length >= 0.5) strengths.push(`Good progress through ${C.books[b].short}: ${n.done} of ${n.ls.length} lessons completed.`);
      if (n.avg != null && n.avg < 60) next.push(`Revise the lessons in ${C.books[b].short} and retake the checkpoints to improve the ${n.avg}% average.`);
      if (n.ls.length && n.done / n.ls.length < 0.25) next.push(`Complete more lessons in ${C.books[b].short} at home (${n.done} of ${n.ls.length} so far).`);
    });
    const miss = ast.filter(x => x.s === "missing").length;
    if (miss) next.push(`Catch up on ${miss} missing assignment${miss === 1 ? "" : "s"}.`);
    if (ast.length && !miss && ast.every(x => x.s === "done")) strengths.push("Every assignment handed in on time.");
    if (!strengths.length) strengths.push("Getting started with the course.");
    if (!next.length) next.push("Keep up the regular work and use the flashcards to lock in key terms and dates.");
    app.querySelector("#rcbox").innerHTML = `
      <div class="rc-tools no-print"><a class="btn sm ghost" href="#student-${esc(uid)}">← Student record</a><button class="hbtn" data-rcprint>Print or save as PDF</button></div>
      <article class="rc">
        <header class="rc-head"><div><div class="rc-kick">IGCSE History · Progress report</div><h1>${esc(s.name)}</h1><p>${esc(y.name)} · ${esc(y.unit.split("(")[0].trim())}</p></div>
          <div class="rc-date"><small>Report date</small><b>${long(Date.now())}</b><small>Last active</small><b>${la ? long(la) : "–"}</b></div></header>
        <div class="rc-sum">
          <div><b>${allDone}<small>/${allLs}</small></b><span>lessons completed</span></div>
          <div><b>${overall != null ? overall + "%" : "–"}</b><span>average checkpoint score</span></div>
          <div><b>${ast.length ? ast.filter(x => x.s === "done" || x.s === "late").length + `<small>/${ast.length}</small>` : "–"}</b><span>assignments handed in</span></div></div>
        ${books.map(({ b, n }) => `<section class="rc-book"><h2>${esc(C.books[b].short)}<span>${esc(C.books[b].title)}</span></h2>
          <div class="rc-row"><div class="rc-bar"><i style="width:${n.ls.length ? Math.round(n.done / n.ls.length * 100) : 0}%"></i></div><span>${n.done} of ${n.ls.length} lessons</span></div>
          <dl class="rc-dl"><div><dt>Average checkpoint</dt><dd>${n.avg != null ? n.avg + "%" : "Not yet"}</dd></div>
            <div><dt>Tests taken</dt><dd>${n.tests.length ? n.tests.map(x => `${esc(x.t.title.replace(/^.*?:\s*/, ""))} ${x.q.score}/${x.q.total}`).join(" · ") : "None yet"}</dd></div>
            <div><dt>How confident they feel</dt><dd>${n.conf.length ? CONF.map((c, i) => ({ c, k: n.conf.filter(x => x === i + 1).length })).filter(x => x.k).map(x => `${x.c} ${x.k}`).join(" · ") : "Not yet recorded"}</dd></div></dl>
        </section>`).join("")}
        ${ast.length ? `<section class="rc-book"><h2>Assignments</h2><ul class="rc-as">${ast.map(x => `<li><span>${esc(V().assignTitle(x.a).title)}</span><em class="rc-${x.s}">${{ done: "Handed in", late: "Handed in late", missing: "Missing", started: "Started" }[x.s]}</em></li>`).join("")}</ul></section>` : ""}
        <div class="rc-two"><section><h3>Strengths</h3><ul>${strengths.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section><section><h3>Next steps</h3><ul>${next.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section></div>
        <section class="rc-comment"><h3>Teacher's comment</h3><textarea class="no-print-border" data-rccomment rows="4" placeholder="Write a comment for parents. It is kept on this computer and printed with the report.">${esc(comment)}</textarea><div class="rc-print-comment">${esc(comment)}</div></section>
        <footer class="rc-foot"><span>Teacher: ${esc(((window.APP_CONFIG || {}).teacher || {}).name || "")}</span><span>igcsehistory.web.app</span></footer>
      </article>`;
    const ta = app.querySelector("[data-rccomment]"), pc = app.querySelector(".rc-print-comment");
    ta.addEventListener("input", () => { try { localStorage.setItem(ckey, ta.value); } catch (e) {} pc.textContent = ta.value; });
    app.onclick = e => { if (e.target.closest("[data-rcprint]")) window.print(); };
  }

  window.Reports = { weekly, card };
})();
