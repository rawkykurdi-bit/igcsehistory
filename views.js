/* Student-facing views */
(function () {
  const { esc, inline, paras, render, hydrateWiki, poster } = window.V;
  const C = window.COURSE, CFG = window.APP_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);

  const bookLessons = id => Object.values(window.LESSONS).filter(l => l.book === id).sort((a, b) => a.ch - b.ch || a.n - b.n);
  const bookTests = id => Object.values(window.TESTS).filter(t => t.book === id).sort((a, b) => (a.ch || 99) - (b.ch || 99));
  const status = id => { const r = window.Store.item(id); if (r.complete) return "done"; return Object.keys(r).some(k => !["updated", "stage"].includes(k)) ? "part" : ""; };
  const bookPct = id => { const ls = bookLessons(id); return ls.length ? Math.round(ls.filter(l => status(l.id) === "done").length / ls.length * 100) : 0; };
  const T0 = CFG.teacher || {};
  const initials = n => (n || "").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  // photo with graceful fallback to gold monogram if img/teacher.jpg isn't there yet
  const photo = cls => `<img class="${cls}" src="${esc(T0.photo || "")}" alt="${esc(T0.name || "")}" onerror="this.remove()">`;
  const avatar = () => `<span class="avatar"><span class="mono">${esc(initials(T0.name))}</span>${photo("")}</span>`;
  const seal = (small) => !(CFG.crest || CFG.shield) ? "" : `<span class="seal"><img src="${esc(small ? (CFG.shield || CFG.crest) : CFG.crest)}" alt="${esc(CFG.schoolName)} crest"></span>`;
  const teacherChip = () => T0.name ? `<div class="teacher-chip plain"><div><small>${esc(T0.label || "Taught by")}</small><b>${esc(T0.name)}</b></div></div>` : "";

  function topbar(crumbs = []) {
    const u = window.Store.user();
    const first = u ? esc(u.name.split(" ")[0]) : "";
    return `<header class="top tb"><div class="wrap">
      <a class="tb-brand" href="#home" aria-label="IGCSE History, home">${seal(true)}<span class="tb-word"><b>IGCSE <em>History</em></b><small>${CFG.schoolShort ? `${esc(CFG.schoolShort)}<i></i>` : ""}${esc(CFG.pathway || "")}</small></span></a>
      ${crumbs.length ? `<nav class="tb-crumbs" aria-label="Breadcrumb">${crumbs.map(([t, h]) => h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join(`<i>/</i>`)}</nav>` : ""}
      <span class="sp"></span>
      ${u && window.Help ? `<div class="tb-help"><button class="tb-ico" data-help="search" aria-label="Search the course">${window.Help.ICON.search}<span>Search</span><kbd>/</kbd></button><button class="tb-ico tb-ask" data-help="ask" aria-label="Ask a question">${window.Help.ICON.ask}<span>Ask</span></button></div>` : ""}
      ${u ? `<nav class="tb-nav" aria-label="Account">${window.Store.isTeacher() ? `<a class="tb-link" href="#teacher"><span class="tb-long">Teacher dashboard</span><span class="tb-short">Dashboard</span></a>` : `<button class="tb-bell" data-nfopen aria-label="Messages from your teacher"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg><span class="tb-badge"></span></button><a class="tb-link" href="#progress"><span class="tb-long">My progress</span><span class="tb-short">Progress</span></a>`}
        <span class="tb-user"><span class="tb-mono" aria-hidden="true">${esc(initials(u.name))}</span><span class="tb-name">${first}</span></span>
        <button class="tb-out" data-act="logout">Sign out</button></nav>` : ""}
    </div></header>
    ${window.Store.mode === "guest" ? `<div class="mode-banner"><div class="wrap">Guest mode: your work is saved on this device only. Sign out to leave guest mode.</div></div>` : ""}
    ${window.Store.mode === "demo" ? `<div class="mode-banner"><div class="wrap">Demo mode: accounts and progress are saved on this device only. Connect Firebase in <b>js/config.js</b> so students can sign in from anywhere and you can track every student.</div></div>` : ""}`;
  }
  const QS = () => window.Quotes;
  function quoteHTML(i) { const q = QS().list[i]; return `<div class="hx-quote ${QS().size(q)}" aria-live="polite"><blockquote>${esc(q.text)}</blockquote><cite>${esc(q.author)}${q.source ? `, <i>${esc(q.source)}</i>` : ""}</cite></div>`; }
  function footQuote() { if (!window.Quotes) return ""; const q = QS().list[QS().pickShort()]; return `<p class="foot-q"><q>${esc(q.text)}</q> <span>${esc(q.author)}</span></p>`; }
  const foot = () => `<footer class="foot"><div class="wrap">${footQuote()}${CFG.schoolName ? `${esc(CFG.schoolName)} · ` : ""}${esc(C.spec)} · Lessons follow the order of the Pearson Edexcel student books. Maps, charts and illustrations are original; historical photographs come from Wikimedia Commons, each credited with its photographer and licence beneath it. Book photos via Wikimedia Commons: Spasskaya Tower by Юрий Д.К. (CC BY 4.0); Reichstag by Jürgen Matern (CC BY-SA 3.0); Empire State Building by Eric Kilby (CC BY-SA 2.0); UN General Assembly hall by Patrick Gruban (CC BY-SA 2.0).</div></footer>`;

  // ---------------- ASSIGNMENTS (student side) ----------------
  function assignTitle(a) {
    const L = window.LESSONS[a.item], T = window.TESTS && window.TESTS[a.item];
    const bk = L ? window.COURSE.books[L.book] : T ? window.COURSE.books[T.book] : null;
    return { title: L ? `Lesson ${L.ch}.${L.n}: ${L.title}` : T ? T.title : a.item, book: bk ? bk.short : "", isTest: !L && !!T };
  }
  function assignDone(rec, a) { const t = assignTitle(a); return t.isTest ? !!(rec && rec.quiz && rec.quiz.done) : !!(rec && rec.complete); }
  function fmtDue(d) { try { return new Date(d + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); } catch { return d; } }
  function daysTo(d) { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((new Date(d + "T00:00:00") - t) / 864e5); }
  async function drawHomework(app, u) {
    const box = app.querySelector("#hw"); if (!box) return;
    const list = await window.Store.assignments(u.year);
    if (!list.length || !document.body.contains(box)) return;
    const rows = list.map(a => { const t = assignTitle(a), rec = window.Store.item(a.item), done = assignDone(rec, a), n = daysTo(a.due);
      const st = done ? ["done", "Done"] : n < 0 ? ["late", `Overdue by ${-n} day${n === -1 ? "" : "s"}`] : n === 0 ? ["soon", "Due today"] : n === 1 ? ["soon", "Due tomorrow"] : ["open", `Due in ${n} days`];
      return { a, t, done, n, st }; }).filter(r => !r.done || r.n >= -7).sort((p, q) => (p.done - q.done) || p.n - q.n);
    if (!rows.length) return;
    const open = rows.filter(r => !r.done).length;
    box.hidden = false;
    box.innerHTML = `<div class="wrap"><div class="hx-sechead"><span>Set by your teacher</span><h2>Your assignments${open ? ` <small>${open} to do</small>` : ""}</h2></div>
      <div class="hw-list">${rows.map(r => `<a class="hw-item ${r.st[0]}" href="#${esc(r.a.item)}">
        <div class="hw-date"><b>${esc(fmtDue(r.a.due).split(" ").slice(1).join(" "))}</b><small>${esc(fmtDue(r.a.due).split(" ")[0])}</small></div>
        <div class="hw-main"><small>${esc(r.t.book)}${r.t.isTest ? " · Unit test" : ""}</small><b>${esc(r.t.title)}</b>${r.a.note ? `<p>${esc(r.a.note)}</p>` : ""}</div>
        <span class="hw-st">${esc(r.st[1])}</span></a>`).join("")}</div></div>`;
  }

  // ---------------- LOGIN ----------------
  function login(app) {
    document.body.dataset.book = "";
    let tab = "in";
    const draw = () => {
      app.innerHTML = `<main class="login2 login3">
        <div class="lx3">
          <figure class="lx3-art" aria-hidden="true"><img src="photo-versailles.jpg" alt=""></figure>
          <div class="lx3-in">
            
            <div class="lx3-mid">
              <div class="lx3-eyebrow">${esc(CFG.pathway)}<span></span><b>Pearson Edexcel 4HI1</b></div>
              <h1 class="lx3-title">IGCSE <em>History</em></h1>
              <p class="lx3-lead">Every lesson from class in one place. Prepare at home, practise for the exam and track your progress.</p>
            </div>
            <ol class="lx3-books">${C.years.flatMap(y => y.books).map((id, i) => { const bk = C.books[id]; const m = (bk.title.match(/(\d{4})\s*[–-]\s*c?(\d{2,4})/) || []); return `<li style="--img:url('lx-${esc(id)}.jpg')"><i>${["I","II","III","IV"][i] || i + 1}</i><b>${esc(bk.short)}</b><em>${m[1] ? esc(m[1] + "–" + m[2]) : ""}</em></li>`; }).join("")}</ol>
            <div class="lx3-foot"><span class="lx3-by">${T0.name ? `<small>Created by</small>${esc(T0.name)}` : ""}</span><span class="lx3-credit">Image: Sir William Orpen, <i>The Signing of Peace in the Hall of Mirrors</i>, 1919</span></div>
          </div>
        </div>
        <div class="login-panel"><div class="lp3-orn" aria-hidden="true"><span></span>International GCSE · History<span></span></div><div class="tabs" role="tablist">
            <button role="tab" aria-selected="${tab === "in"}" data-tab="in">Sign in</button>
            <button role="tab" aria-selected="${tab === "up"}" data-tab="up">Create account</button>
            ${CFG.guestCodes ? `<button role="tab" aria-selected="${tab === "gu"}" data-tab="gu">Guest code</button>` : ""}</div>
          ${tab === "in" ? `<h2>Welcome back</h2><form id="fin">
            <label class="f">Email<input id="li-email" type="email" autocomplete="email" required></label>
            <label class="f">Password<input id="li-pw" type="password" autocomplete="current-password" required></label>
            <div class="err" id="err"></div><button class="btn" type="submit">Sign in</button>
            <button class="btn ghost sm" type="button" data-act="reset">Forgot password?</button></form>`
          : tab === "gu" ? `<h2>Enter with a code</h2><form id="fgu">
            <p class="muted" style="margin-top:0">No account needed. Your work is saved on this device only.</p>
            <label class="f">Guest code<input id="gu-code" required autocomplete="off" autocapitalize="characters"></label>
            <div class="err" id="err"></div><button class="btn" type="submit">Enter</button></form>`
          : `<h2>Create your account</h2><form id="fup">
            <label class="f">Full name<input id="su-name" required autocomplete="name"></label>
            <label class="f">Email<input id="su-email" type="email" required autocomplete="email"></label>
            <label class="f">Password (6+ characters)<input id="su-pw" type="password" minlength="6" required autocomplete="new-password"></label>
            <label class="f">Year group<select id="su-year"><option value="y10">Year 10</option><option value="y11">Year 11</option></select></label>
            ${CFG.openSignup ? "" : `<label class="f">Class code (from your teacher)<input id="su-code" autocomplete="off"></label>`}
            ${window.Store.mode === "demo" ? `<details class="small"><summary>I'm a teacher</summary><label class="f" style="margin-top:8px">Teacher code<input id="su-tcode" autocomplete="off"></label></details>` : ""}
            <div class="err" id="err"></div><button class="btn" type="submit">Create account</button></form>`}
          ${window.Store.mode === "demo" ? `<p class="small muted" style="margin-top:18px;max-width:420px">Demo mode: create any account, or use the teacher code <b>${esc(CFG.demoTeacherCode)}</b> to see the dashboard.</p>` : ""}
        </div></main>`;
    };
    draw();
    app.onclick = async e => {
      const t = e.target.closest("[data-tab]"); if (t) { tab = t.dataset.tab; draw(); return; }
      if (e.target.closest("[data-act=reset]")) {
        const em = $("#li-email").value; if (!em) { $("#err").textContent = "Type your email first, then press Forgot password."; return; }
        try { await window.Store.resetPassword(em); window.App.toast("Password reset email sent."); } catch (er) { $("#err").textContent = er.message; }
      }
    };
    app.onsubmit = async e => {
      e.preventDefault(); const err = $("#err"); err.textContent = ""; const btn = e.target.querySelector("[type=submit]"); btn.disabled = true;
      try {
        if (e.target.id === "fin") await window.Store.signIn($("#li-email").value, $("#li-pw").value);
        else if (e.target.id === "fgu") await window.Store.guestIn($("#gu-code").value);
        else await window.Store.signUp({ name: $("#su-name").value, email: $("#su-email").value, password: $("#su-pw").value, year: $("#su-year").value, code: $("#su-code") ? $("#su-code").value : "", teacherCode: $("#su-tcode") ? $("#su-tcode").value : "" });
        app.onclick = app.onsubmit = null;
        location.hash = "#home"; window.App.route();
      } catch (er) { err.textContent = er.message; btn.disabled = false; }
    };
  }

  // ---------------- HOME: pick year ----------------
  function home(app) {
    document.body.dataset.book = "";
    const QI = QS().pickMain();
    const u = window.Store.user(), isT = window.Store.isTeacher();
    const myYear = C.years.find(y => y.id === u.year) || C.years[0];
    const myLessons = myYear.books.flatMap(bookLessons);
    const done = myLessons.filter(l => status(l.id) === "done").length;
    const next = myLessons.find(l => status(l.id) !== "done");
    const checks = Object.entries(window.Store.cache).filter(([k, v]) => inYear(k, myYear.id, v)).map(([, v]) => v).filter(v => v.check && v.check.done).map(v => v.check.score / v.check.total);
    const avg = checks.length ? Math.round(checks.reduce((x, c) => x + c, 0) / checks.length * 100) + "%" : "–";
    const hour = new Date().getHours(), hi = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    app.innerHTML = topbar() + `<main>
      <section class="idband dash-hero hx"><div class="wrap">
        <div class="hx-main">
          ${CFG.schoolName ? `<div class="hx-school">${seal()}<span><b>${esc(CFG.schoolName)}</b>${CFG.tagline ? `<i>${esc(CFG.tagline)}</i>` : ""}</span></div>` : ""}
          <div class="hx-eyebrow">${esc(CFG.pathway)}<span></span>Pearson Edexcel 4HI1</div>
          <h1 class="hx-title">IGCSE <em>History</em></h1>
          ${T0.name ? `<div class="m-only hx-mteach">${esc(T0.label || "Taught by")} <b>${esc(T0.name)}</b></div>` : ""}
          <p class="hx-greet">${hi}, ${esc(u.name.split(" ")[0])}. ${isT ? "Your classes, lessons and students' work are all here." : next ? "Pick up where you left off, or choose your class below." : "You've completed every lesson so far: brilliant work."}</p>
          <div class="hx-actions">
            ${isT ? `<a class="hbtn" href="#teacher">Open teacher dashboard <span>→</span></a><a class="hbtn ghost" href="#y10">Browse lessons</a>`
              : `${next ? `<a class="hbtn" href="#${next.id}">${done ? "Continue" : "Start"}: Lesson ${next.ch}.${next.n} <span>→</span></a>` : ""}<a class="hbtn ghost" href="#progress">My progress</a>`}
          </div>
          ${isT ? "" : `<div class="mini-stats">${myYear.books.map(bid => { const ls = bookLessons(bid), d = ls.filter(l => status(l.id) === "done").length; return `<div><b>${d}<small style="font-size:18px;opacity:.6">/${ls.length}</small></b><span>${esc(C.books[bid].short)}</span></div>`; }).join("")}<div><b>${esc(myYear.name)}</b><span>your class</span></div></div>`}
        </div>
        <div class="hx-flip" role="button" tabindex="0" aria-pressed="false" aria-label="Flip card to meet your teacher">
          <div class="hx-flip-in">
            <div class="hx-face hx-front">
              ${CFG.crest ? `<img class="hx-crestbg" src="${esc(CFG.crest)}" alt="">` : ""}
              <div class="hx-qhead"><small>Why we study history</small><button type="button" class="hx-shuffle" aria-label="Show another quote" title="Another quote"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 7h11l-3-3M20 17H9l3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
              ${quoteHTML(QI)}
              ${T0.name ? `<span class="hx-fliphint">Meet your teacher <i>↻</i></span>` : ""}
            </div>
            ${T0.name ? `<div class="hx-face hx-back"><div class="hx-frame"><span class="mono">${esc(initials(T0.name))}</span>${photo("ph")}</div>
              <div class="hx-cap"><small>${esc(T0.label || "Taught by")}</small><b>${esc(T0.name)}</b><span class="hx-fliphint">Back <i>↻</i></span></div></div>` : ""}
          </div>
        </div>
      </div>
<span class="hx-credit-rr">Photo: Library of Congress Reading Room, Carol M. Highsmith</span><div class="hx-paint" aria-hidden="true"><svg viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice">
        <defs>
          <filter id="brush" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".012 .06" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="26"/></filter>
          <filter id="brush2" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".02 .12" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>
          <filter id="grainy"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .18 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe8db" stop-opacity="0"/><stop offset=".35" stop-color="#f2c9a0" stop-opacity=".55"/><stop offset=".6" stop-color="#e58f7a"/><stop offset=".8" stop-color="#8d4b6b"/><stop offset="1" stop-color="#2a1d33"/></linearGradient>
          <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe3a8"/><stop offset=".6" stop-color="#f6b469" stop-opacity=".8"/><stop offset="1" stop-color="#f6b469" stop-opacity="0"/></radialGradient>
          <radialGradient id="bronze" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#f3d39a"/><stop offset=".35" stop-color="#b9833f"/><stop offset=".8" stop-color="#5b3a1c"/><stop offset="1" stop-color="#2d1c0f"/></radialGradient>
          <linearGradient id="rod" x1="0" x2="1"><stop offset="0" stop-color="#3b2714"/><stop offset=".5" stop-color="#a8773d"/><stop offset="1" stop-color="#2b1b0d"/></linearGradient>
        </defs>
        <rect width="1600" height="520" fill="url(#sky)"/>
        <circle cx="1210" cy="250" r="120" fill="url(#sun)"/>
        <g filter="url(#brush)">
          <path d="M0 300 C220 250 380 330 600 285 S1000 230 1250 290 1520 260 1600 275 V520 H0Z" fill="#c9746d" opacity=".75"/>
          <path d="M0 345 C260 300 460 380 760 330 S1180 300 1400 350 1560 330 1600 335 V520 H0Z" fill="#6f8f8a" opacity=".85"/>
          <path d="M0 395 C300 360 520 420 820 385 S1260 360 1600 400 V520 H0Z" fill="#3f5d63"/>
        </g>
        <g filter="url(#brush2)" opacity=".9">
          <path d="M-20 420 C200 405 420 440 700 425 S1200 410 1620 440 V520 H-20Z" fill="#2b2a3f"/>
          <path d="M0 468 C380 455 760 480 1100 465 S1500 470 1600 478 V520 H0Z" fill="#1c1622"/>
        </g>
        <g opacity=".55" filter="url(#brush2)"><path d="M120 360 l18 -70 l16 70Z M205 372 l12 -48 l11 48Z M1440 380 l14 -56 l13 56Z" fill="#2f4a47"/></g>
        <g class="hx-sculpt">
          <rect x="62" y="250" width="5" height="180" rx="2.5" fill="url(#rod)"/>
          <ellipse cx="64.5" cy="248" rx="8" ry="12" fill="url(#bronze)"/>
          <rect x="84" y="290" width="3.5" height="140" rx="2" fill="url(#rod)" opacity=".85"/>
          <circle cx="1020" cy="330" r="46" fill="url(#bronze)"/>
          <circle cx="1090" cy="352" r="22" fill="url(#bronze)" opacity=".9"/>
          <path d="M960 330 A60 60 0 0 1 1080 300" stroke="#c99a57" stroke-width="3" fill="none" opacity=".7"/>
        </g>
        <rect width="1600" height="520" filter="url(#grainy)" opacity=".6"/>
      </svg></div>
            <nav class="hx-books wrap" aria-label="Books">${C.years.flatMap(y => y.books.map(id => { const b = C.books[id]; const m = (b.title.match(/(\d{4})\s*[–-]\s*c?(\d{2,4})/) || []); return `<a href="#book-${esc(id)}" class="bk-${esc(id)}"><i class="bk-ph" style="background-image:url(photo-book-${esc(id)}.jpg)"></i><small>${esc(y.name)}</small><b>${esc(b.short)}</b><span>${m[1] ? esc(m[1] + "–" + m[2]) : ""}</span></a>`; })).join("")}</nav>
      </section>
      ${isT ? "" : `<section class="band hw-band" id="hw" hidden></section>`}
      ${isT ? `<section class="band hx-classes"><div class="wrap">
        <div class="hx-sechead"><span>Courses</span><h2>Choose your class</h2></div>
        <div class="hx-cgrid">${C.years.map(y => `
        <a class="hx-class" href="#${y.id}">
          <div class="hx-ctop"><span class="hx-cyear">${esc(y.name.replace("Year ", ""))}</span><div><small>Year</small><b>${esc(y.unit.split("(")[0].trim())}</b></div>${u.year === y.id && !isT ? `<em>Your class</em>` : ""}</div>
          <p>${esc(y.blurb)}</p>
          <ul>${y.books.map(id => { const bk = C.books[id]; const m = (bk.title.match(/(\d{4})\s*[–-]\s*c?(\d{2,4})/) || []); return `<li><i class="li-ph" style="background-image:url(photo-book-${esc(id)}.jpg)"></i><b>${esc(bk.short)}</b><span>${m[1] ? esc(m[1] + "–" + m[2]) : ""}</span></li>`; }).join("")}</ul>
          <span class="hx-cgo">Open ${esc(y.name)} <i>→</i></span>
        </a>`).join("")}</div></div></section>` : yourClass(myYear)}</main>` + foot();
    if (!isT) drawHomework(app, u);
    const sh = app.querySelector(".hx-shuffle");
    if (sh) sh.addEventListener("click", e => { e.stopPropagation(); const box = app.querySelector(".hx-quote"); if (!box || box.classList.contains("out")) return;
      box.classList.add("out"); sh.classList.add("spin"); setTimeout(() => sh.classList.remove("spin"), 500);
      setTimeout(() => { const d = document.createElement("div"); d.innerHTML = quoteHTML(QS().pickMain()); const nb = d.firstElementChild; nb.classList.add("out"); box.replaceWith(nb); requestAnimationFrame(() => requestAnimationFrame(() => nb.classList.remove("out"))); }, 280); });
    if (sh) sh.addEventListener("keydown", e => e.stopPropagation());
    const fl = app.querySelector(".hx-flip");
    if (fl && T0.name) { const t = () => { fl.classList.toggle("on"); fl.setAttribute("aria-pressed", fl.classList.contains("on")); };
      fl.addEventListener("click", t); fl.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); t(); } }); }
  }

  // Student home: their own class, with progress for each book (no repeat of the book row above)
  function yourClass(y) {
    const other = C.years.find(z => z.id !== y.id);
    const card = id => {
      const bk = C.books[id], ls = bookLessons(id), ts = bookTests(id), done = ls.filter(l => status(l.id) === "done").length;
      const nx = ls.find(l => status(l.id) !== "done"), pct = ls.length ? Math.round(done / ls.length * 100) : 0;
      const m = (bk.title.match(/(\d{4})\s*[–-]\s*c?(\d{2,4})/) || []);
      const tdone = ts.filter(t => window.Store.item(t.id).submitted || (window.Store.item(t.id).quiz || {}).done).length;
      return `<div class="yc-book">
        <a class="yc-ph" href="#book-${esc(id)}" style="background-image:url(photo-book-${esc(id)}.jpg)" aria-label="${esc(bk.short)}"></a>
        <div class="yc-body">
          <div class="yc-top"><a href="#book-${esc(id)}"><b>${esc(bk.short)}</b></a><span>${m[1] ? esc(m[1] + "–" + m[2]) : ""}</span></div>
          <div class="yc-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(bk.short)} progress"><i style="width:${pct}%"></i></div>
          <div class="yc-nums"><span><b>${done}</b> of ${ls.length} lessons</span><span><b>${tdone}</b> of ${ts.length} tests</span></div>
          ${nx ? `<a class="yc-next" href="#${esc(nx.id)}"><small>${done ? "Next" : "Start"}</small>${nx.ch}.${nx.n} ${esc(nx.title)} <i>→</i></a>` : `<span class="yc-next done">All lessons complete ✓</span>`}
        </div></div>`;
    };
    return `<section class="band yc"><div class="wrap">
      <div class="hx-sechead"><span>Your class</span><h2>${esc(y.name)} <em>· ${esc(y.unit.split("(")[0].trim())}</em></h2></div>
      <div class="yc-grid">${y.books.map(card).join("")}</div>
      <a class="yc-cards" href="#cards"><span class="yc-cards-ico" aria-hidden="true">Aa</span><span><b>Flashcards</b><small>Key terms, dates and people · 5 minutes a day</small></span><i>→</i></a>
      <div class="yc-foot"><a href="#${esc(y.id)}">Open ${esc(y.name)} <i>→</i></a>${other ? `<a class="yc-other" href="#${esc(other.id)}">Browse ${esc(other.name)}</a>` : ""}</div>
    </div></section>`;
  }

  // ---------------- YEAR: pick book ----------------
  function year(app, yid) {
    const y = C.years.find(x => x.id === yid); document.body.dataset.book = "";
    app.innerHTML = topbar([[y.name]]) + `<main>
      <section class="hero ph-duo"><i class="duo-a" style="background-image:url(photo-book-${y.books[0]}.jpg)"></i><i class="duo-b" style="background-image:url(photo-book-${y.books[1]}.jpg)"></i><div class="wrap"><div><div class="kicker">${esc(y.unit)}</div><h1>${esc(y.name)} <em>History</em></h1><p class="lead">${esc(y.blurb)} Choose a book.</p></div>
      <div class="art">${poster(y.books[0], 600, 300).replace('class="bg"', 'style="width:100%;height:100%"')}</div></div></section>
      <section class="band"><div class="wrap"><div class="grid2">${y.books.map(bid => { const b = C.books[bid], n = bookLessons(bid).length, p = bookPct(bid); return `
        <a class="pick" href="#book-${bid}" style="--accent:${{ ussr: "#c8281e", germany: "#b8322a", usa: "#1f4fa8", un: "#0b7fc2" }[bid]};--deep:${{ ussr: "#3b0d0a", germany: "#17181c", usa: "#0c1f45", un: "#06324f" }[bid]}">
        <div class="cov"><i class="cov-ph" style="background-image:url(photo-book-${bid}.jpg)"></i><h3>${esc(b.short)}</h3></div>
        <div class="meta"><b>${esc(b.title)}</b><span class="muted small">${esc(b.spec)}</span><span class="muted">${esc(b.blurb)}</span>
        ${b.ready ? `<span class="small">${n} lessons · ${p}% complete</span><div class="bar"><i style="width:${p}%"></i></div>` : `<span class="chip part">Lessons coming soon</span>`}</div></a>`; }).join("")}</div></div></section></main>` + foot();
  }

  // ---------------- BOOK: chapters + lessons ----------------
  function book(app, bid) {
    const b = C.books[bid], y = C.years.find(x => x.id === b.year); document.body.dataset.book = bid;
    const ls = bookLessons(bid), ts = bookTests(bid), p = bookPct(bid);
    const next = ls.find(l => status(l.id) !== "done");
    app.innerHTML = topbar([[y.name, "#" + y.id], [b.short]]) + `<main>
      <section class="hero"><div class="wrap"><div><div class="kicker">${esc(b.spec)}</div><h1>${esc(b.title)}</h1><p class="lead">${esc(b.blurb)}</p>
        ${b.ready ? `<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-top:16px">${next ? `<a class="btn light" href="#${next.id}">${p ? "Continue" : "Start"}: ${esc(next.title)}</a>` : `<span class="chip done">All lessons complete</span>`}
        <span>${p}% complete</span>${Object.keys(window.CHAPTERS).some(k => k.startsWith(bid + "-")) ? `<a class="btn sm ghost light-ghost" href="#rev-${bid}">Revision: timeline, people & key terms</a>` : ""}${(CFG.ereader || []).includes(bid) ? `<button type="button" class="btn sm ghost light-ghost er-btn" data-ereader="${esc(bid)}">Download for e-reader</button>` : ""}</div>` : ""}</div>
        <div class="art">${poster(bid, 600, 300).replace('class="bg"', 'style="width:100%;height:100%"')}</div></div></section>
      <section class="band"><div class="wrap">
      ${!b.ready ? `<div class="callout"><h4>Lessons for this book are being added</h4><p>The chapters below show what you will study. Lessons will appear here in book order.</p></div>` : ""}
      ${b.chapters.map(ch => { const cl = ls.filter(l => l.ch === ch.n), ct = ts.filter(t => t.ch === ch.n); return `<div class="chap">
        <div class="chap-head"><span class="num">${ch.n}</span><h2 style="margin:0">${esc(ch.title)}</h2>${ch.pages ? `<span class="muted small">Book pages ${esc(ch.pages)}</span>` : ""}</div>
        <div class="lessons">${cl.map(l => { const s = status(l.id); return `<a class="lcard has-thumb" href="#${l.id}">${lessonThumb(l)}<span class="n">Lesson ${l.ch}.${l.n}${l.pages ? " · pp. " + esc(l.pages) : ""}</span>
          <div><h4>${esc(l.title)}</h4><div class="eq">${esc(l.eq)}</div></div>
          <div class="foot"><span>${l.mins || 50} min</span>${s === "done" ? `<span class="chip done">✓ Done</span>` : s === "part" ? `<span class="chip part">In progress</span>` : `<span class="chip">Not started</span>`}</div></a>`; }).join("")}
          ${window.CHAPTERS[bid + "-" + ch.n] ? `<a class="lcard ko" href="#ko-${bid}-${ch.n}"><span class="n">Chapter ${ch.n} · Revision</span><div><h4>Knowledge organiser & chapter enquiry</h4><div class="eq">${esc(window.CHAPTERS[bid + "-" + ch.n].enquiry.q)}</div></div><div class="foot"><span>Summary · dates · people · terms</span>${window.Store.item("ko-" + bid + "-" + ch.n).done ? `<span class="chip done">✓ Enquiry written</span>` : `<span class="chip">Enquiry</span>`}</div></a>` : ""}
          ${ct.map(t => { const r = window.Store.item(t.id); return `<a class="lcard test" href="#${t.id}"><span class="n">Unit test</span><div><h4>${esc(t.title)}</h4><div class="eq">${t.qs.length} quick questions + exam questions</div></div>
          <div class="foot"><span>${t.mins || 40} min</span>${r.quiz && r.quiz.done ? `<span class="chip done">${r.quiz.score}/${r.quiz.total}</span>` : `<span class="chip">Not taken</span>`}</div></a>`; }).join("")}
          ${!cl.length && !ct.length ? `<p class="muted">Coming soon.</p>` : ""}</div></div>`; }).join("")}
      ${ts.filter(t => !t.ch).map(t => `<div class="chap"><div class="chap-head"><span class="num">★</span><h2 style="margin:0">${esc(t.title)}</h2></div>
        <a class="lcard test" href="#${t.id}" style="max-width:420px"><span class="n">Full exam practice</span><div><h4>${esc(t.title)}</h4><div class="eq">${esc(t.blurb || "")}</div></div><div class="foot"><span>${t.mins} min</span></div></a></div>`).join("")}
      </div></section></main>` + foot();
    if (window.MAP) window.MAP.hydrate(app);
  }

  // ---------------- LESSON THUMBNAILS ----------------
  function lessonPhoto(L) { const p = (window.LPHOTOS || {})[L.id]; return p ? `<div class="lphoto">${render(Object.assign({ t: "photo" }, p))}</div>` : ""; }
  function lessonThumb(L) {
    const P = (window.LPHOTOS || {})[L.id];
    const t = P ? { img: P.src } : ((window.THUMBS || {})[L.id] || { book: 1 });
    let inner;
    if (t.img) inner = `<img src="${esc(t.img)}" alt="" loading="lazy" class="${t.pp ? "pp" : ""}" onerror="this.parentNode.classList.add('fb');this.remove()">`;
    else if (t.art && window.ART) { try { inner = window.ART.scene(t.art, t.opt || undefined); } catch (e) { inner = ""; } }
    else if (t.map && window.MAP) { const vs = [L.hook && L.hook.visual, L.hook && L.hook.visual2, ...(L.learn || []).flatMap(s => [s.v, s.v2])].filter(Boolean); const m = vs.find(v => v.t === "map"); inner = m ? window.MAP.placeholder(Object.assign({}, m, { title: null, legend: false, caption: null, ask: null })) : ""; }
    if (!inner) inner = `<img src="photo-book-${esc(L.book)}.jpg" alt="" loading="lazy" class="bk">`;
    return `<span class="lthumb ${t.map ? "is-map" : t.art ? "is-art" : t.pp ? "is-pp" : ""}" aria-hidden="true"><span class="lt-in">${inner}</span><b>${L.ch}.${L.n}</b></span>`;
  }

  // ---------------- KNOWLEDGE ORGANISER ----------------
  function chapterTerms(bid, n) { const seen = new Set(); return bookLessons(bid).filter(l => n == null || l.ch === n).flatMap(l => (l.terms || []).map(t => [t[0], t[1], l])).filter(([t]) => { const k = t.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }); }
  function ko(app, bid, n) {
    const b = C.books[bid], y = C.years.find(x => x.id === b.year), K = window.CHAPTERS[bid + "-" + n], ch = b.chapters.find(c => c.n === n);
    document.body.dataset.book = bid;
    const id = "ko-" + bid + "-" + n, r = window.Store.item(id);
    const terms = chapterTerms(bid, n);
    app.innerHTML = topbar([[y.name, "#" + y.id], [b.short, "#book-" + bid], ["Chapter " + n + " revision"]]) + `<main>
      <section class="lesson-hero"><div class="wrap"><div class="kicker">Chapter ${n} · Knowledge organiser${ch.pages ? " · Book pages " + esc(ch.pages) : ""}</div><h1>${esc(ch.title)}</h1>
        <div class="eqbox"><div class="lab">Chapter enquiry</div><q>${esc(K.enquiry.q)}</q></div></div></section>
      <div class="wrap" style="padding:28px 0 40px">
        ${r.feedback || r.mark ? `<div class="feedback-box"><b>Feedback from your teacher${r.mark ? " · " + esc(r.mark) : ""}</b><p style="margin:6px 0 0">${esc(r.feedback || "")}</p></div>` : ""}
        <div class="ko-grid">
          <div class="box ko-sum"><h3>The chapter in a nutshell</h3><ul>${K.summary.map(s => `<li>${inline(s)}</li>`).join("")}</ul></div>
          <div class="box"><h3>Key dates</h3><dl class="kdates">${K.dates.map(([d, t]) => `<dt>${esc(d)}</dt><dd>${inline(t)}</dd>`).join("")}</dl></div>
          <div class="box"><h3>Key people</h3><dl class="terms">${K.people.map(([p, t]) => `<dt>${esc(p)}</dt><dd>${inline(t)}</dd>`).join("")}</dl></div>
          <div class="box"><h3>Key terms</h3><dl class="terms">${terms.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl></div>
        </div>
        <div class="act" style="margin-top:24px"><h3>Chapter enquiry: ${esc(K.enquiry.q)}</h3>${K.enquiry.intro ? `<p class="how">${inline(K.enquiry.intro)}</p>` : ""}
          ${K.enquiry.plan ? `<details class="reveal" open><summary>Plan your answer</summary><ol>${K.enquiry.plan.map(p => `<li>${inline(p)}</li>`).join("")}</ol></details>` : ""}
          <textarea id="koans" rows="14" placeholder="Write your extended answer here. It saves as you type.">${esc(r.text || "")}</textarea><div class="wc" id="kowc"></div><span class="saved"></span>
          ${K.enquiry.model ? `<details class="reveal"><summary>Read a model answer</summary>${paras(K.enquiry.model)}</details>` : ""}</div>
        <div class="nextrow"><a class="btn ghost" href="#book-${bid}">← Back to the book</a><button class="btn ghost" onclick="window.print()">Print this page</button></div>
      </div></main>` + foot();
    const ta = $("#koans"), wc = $("#kowc"); const cnt = () => wc.textContent = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) + " words";
    const sv = window.A.debounce(() => { window.Store.save(id, { text: ta.value, done: ta.value.trim().split(/\s+/).length >= 150 }); const s = ta.parentNode.querySelector(".saved"); s.textContent = "✓ Saved"; setTimeout(() => s.textContent = "", 1800); });
    ta.addEventListener("input", () => { cnt(); sv(); }); cnt();
  }
  function rev(app, bid) {
    const b = C.books[bid], y = C.years.find(x => x.id === b.year); document.body.dataset.book = bid;
    const Ks = b.chapters.map(c => window.CHAPTERS[bid + "-" + c.n]).filter(Boolean);
    const dates = Ks.flatMap(K => K.dates.map(d => [d[0], d[1], K.n]));
    const ppl = []; const seen = new Set(); Ks.forEach(K => K.people.forEach(p => { if (!seen.has(p[0])) { seen.add(p[0]); ppl.push(p); } }));
    const terms = chapterTerms(bid, null).sort((a, c) => a[0].localeCompare(c[0]));
    app.innerHTML = topbar([[y.name, "#" + y.id], [b.short, "#book-" + bid], ["Revision"]]) + `<main>
      <section class="lesson-hero"><div class="wrap"><div class="kicker">Revision</div><h1>${esc(b.title)}</h1><p class="lead">The whole book on one page: every key date in order, every key person and every key term.</p></div></section>
      <div class="wrap" style="padding:28px 0 40px">
        <div class="box"><h3>Master timeline</h3><dl class="kdates">${dates.map(([d, t, n]) => `<dt>${esc(d)}</dt><dd>${inline(t)} <span class="muted small">(Ch. ${n})</span></dd>`).join("")}</dl></div>
        <div class="ko-grid" style="margin-top:20px"><div class="box"><h3>Key people</h3><dl class="terms">${ppl.map(([p, t]) => `<dt>${esc(p)}</dt><dd>${inline(t)}</dd>`).join("")}</dl></div>
        <div class="box"><h3>Glossary (${terms.length} terms)</h3><dl class="terms">${terms.map(([t, d, l]) => `<dt>${esc(t)}</dt><dd>${esc(d)} <a class="small" href="#${l.id}">Lesson ${l.ch}.${l.n}</a></dd>`).join("")}</dl></div></div>
        <div class="nextrow"><a class="btn ghost" href="#book-${bid}">← Back to the book</a><button class="btn ghost" onclick="window.print()">Print this page</button></div>
      </div></main>` + foot();
  }

  function lessonNav(L, list, idx) {
    const prev = list[idx - 1], nxt = list[idx + 1];
    const test = Object.values(window.TESTS || {}).find(t => t.book === L.book && t.ch === L.ch);
    const lastInCh = !nxt || nxt.ch !== L.ch;
    const card = (href, dir, kick, title, cls = "") => `<a class="ln-card ln-${dir} ${cls}" href="${href}"><span class="ln-k">${dir === "prev" ? "← " : ""}${kick}${dir === "next" ? " →" : ""}</span><span class="ln-t">${esc(title)}</span></a>`;
    const p = prev ? card("#" + prev.id, "prev", `Previous · Lesson ${prev.ch}.${prev.n}`, prev.title) : card("#book-" + L.book, "prev", "Back to", (C.books[L.book] || {}).title || "Book contents");
    let n;
    if (lastInCh && test) n = card("#" + test.id, "next", `Next · Chapter ${L.ch} test`, test.title || "Chapter test", "ln-test") + (nxt ? `<a class="ln-skip" href="#${nxt.id}">or skip to Lesson ${nxt.ch}.${nxt.n} →</a>` : "");
    else if (nxt) n = card("#" + nxt.id, "next", `Next · Lesson ${nxt.ch}.${nxt.n}`, nxt.title);
    else n = card("#rev-" + L.book, "next", "Finished the book · Revision", "Revise the whole book");
    return `<nav class="lnav" aria-label="Lesson navigation">${p}<div class="ln-nx">${n}</div></nav>`;
  }
  // ---------------- LESSON ----------------
  const STAGES = [["think", "Think"], ["learn", "Learn"], ["do", "Do"], ["check", "Check"], ["exam", "Exam practice"], ["review", "Reflect"]];
  function lesson(app, id) {
    const L = window.LESSONS[id], b = C.books[L.book], y = C.years.find(x => x.id === b.year);
    document.body.dataset.book = L.book;
    const T = window.Store.isTeacher();
    const rec = () => window.Store.item(id);
    let stage = rec().stage || "think";
    const list = bookLessons(L.book), idx = list.findIndex(l => l.id === id), prev = list[idx - 1], nxt = list[idx + 1];
    const save = patch => window.Store.save(id, patch);
    const tn = k => T && L.teacher && L.teacher[k] ? `<div class="teacher-note"><b>Teacher notes</b>${paras(L.teacher[k])}</div>` : "";
    const doNow = (() => {
      const before = list.slice(0, idx).filter(l => l.check && l.check.length); if (!before.length) return [];
      let seed = [...id].reduce((s, ch) => s * 31 + ch.charCodeAt(0) >>> 0, 7) + Math.floor(Date.now() / 6048e5);
      const rnd = n => { seed = (seed * 9301 + 49297) % 233280; return Math.floor(seed / 233280 * n); };
      const pick = (ls, n) => { const out = []; for (let t = 0; t < n * 4 && out.length < n && ls.length; t++) { const l = ls[rnd(ls.length)], q = l.check[rnd(l.check.length)]; if (!out.some(o => o.q === q.q)) out.push(Object.assign({}, q, { q: q.q + ` (from Lesson ${l.ch}.${l.n})` })); } return out; };
      const last = before.slice(-1), recent = before.slice(-5, -1), older = before.slice(0, -5);
      return pick(last, 2).concat(pick(recent.length ? recent : last, 2), pick(older.length ? older : (recent.length ? recent : last), 1)).slice(0, 5);
    })();
    const stageOk = k => { const r = rec(); return { think: !!r.eq1, learn: !!r.read, do: r.act && Object.values(r.act).some(a => a.done), check: r.check && r.check.done, exam: r.exam && r.exam.done, review: !!r.complete }[k]; };

    app.innerHTML = topbar([[y.name, "#" + y.id], [b.short, "#book-" + b.id], ["Lesson " + L.ch + "." + L.n]]) + `<main>
      <section class="lesson-hero"><div class="wrap"><div class="kicker">Chapter ${L.ch} · Lesson ${L.ch}.${L.n}${L.pages ? " · Book pages " + esc(L.pages) : ""}</div>
        <h1>${esc(L.title)}</h1>
        <div class="eqbox"><div class="lab">Essential question</div><q>${esc(L.eq)}</q></div>${(window.SUMM||{})[L.id] ? `<div class="sm-row" data-summ="${esc(L.id)}"><span>Lesson summary</span><button type="button" data-sl="ku" lang="ckb">کوردی</button><button type="button" data-sl="ar" lang="ar">العربية</button></div>` : ""}
        ${window.WHYNOW && window.WHYNOW[id] && window.Help ? `<button class="wn-btn" data-whynow="${id}">${window.Help.ICON.globe}<span>Why it matters today</span></button>` : ""}
        <nav class="steps" aria-label="Lesson steps">${STAGES.map(([k, t], i) => `<a href="javascript:void 0" data-stage="${k}"><b>${i + 1}</b>${t}</a>`).join("")}</nav></div></section>
      <div class="wrap lesson-body"><div class="lb-main"><div id="stagebox"></div>${lessonNav(L, list, idx)}</div>
        <aside class="side">
          <div class="box"><h4>By the end of this lesson you will…</h4><ul class="objs">${L.objectives.map(o => `<li>${inline(o)}</li>`).join("")}</ul></div>
          ${L.terms && L.terms.length ? `<div class="box"><h4>Key terms</h4><dl class="terms">${L.terms.map(([t, d]) => `<dt>${esc(t)}</dt><dd>${esc(d)}</dd>`).join("")}</dl></div>` : ""}
          <div class="box"><h4>Teaching mode</h4><button class="btn sm ghost" data-act="present">Present in class</button>
          ${T ? `<p class="small muted" style="margin-top:8px">You're signed in as a teacher, so teacher notes and answers are shown.</p>` : ""}</div>
        </aside></div></main>` + foot();

    const box = $("#stagebox");
    function nav(k) {
      stage = k; save({ stage: k });
      app.querySelectorAll("[data-stage]").forEach(a => { a.classList.toggle("on", a.dataset.stage === k); a.classList.toggle("ok", a.dataset.stage !== k && !!stageOk(a.dataset.stage)); if (a.dataset.stage === k) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current"); });
      const i = STAGES.findIndex(s => s[0] === k);
      const nextBtn = i < STAGES.length - 1 ? `<button class="btn" data-go="${STAGES[i + 1][0]}">Next: ${STAGES[i + 1][1]} →</button>` : "";
      const backBtn = i > 0 ? `<button class="btn ghost" data-go="${STAGES[i - 1][0]}">← ${STAGES[i - 1][1]}</button>` : `<span></span>`;
      const r = rec();
      let h = "";
      if (r.feedback || r.mark) h += `<div class="feedback-box"><b>Feedback from your teacher${r.mark ? " · " + esc(r.mark) : ""}</b><p style="margin:6px 0 0">${esc(r.feedback || "")}</p></div>`;
      if (k === "think" && doNow.length) h += `<div class="act donow"><h3>Do Now: remember earlier lessons</h3><p class="how">Five quick questions from earlier lessons in this book. Answer from memory first: no looking back!</p><div id="donowbox"></div></div>`;
      if (k === "think") h += `<div class="stage-tag">Step 1 · Think</div><h2>${esc(L.hook.title || "Starter")}</h2>
          <div class="prose">${paras(L.hook.text || "")}</div>${lessonPhoto(L)}${render(L.hook.visual)}${render(L.hook.visual2)}
          ${L.hook.source ? srcHTML(L.hook.source) : ""}
          <div class="act"><h3>Your first answer</h3><p class="how">Before you learn anything new, have a go at the essential question: <b>${esc(L.eq)}</b> Write two or three sentences. You'll come back to this at the end.</p>
          <textarea id="eq1" placeholder="My first thoughts are…">${esc(r.eq1 || "")}</textarea><span class="saved"></span></div>${tn("think")}`;
      if (k === "learn") { const SM = (window.SIMPLE || {})[L.id], smOn = !!SM && (() => { try { return localStorage.getItem("hx_simple") === "1"; } catch (e) { return false; } })(); h += `<div class="stage-tag">Step 2 · Learn</div>${SM ? `<div class="simp-bar"><span>Reading level</span><div class="simp-seg" role="group"><button type="button" data-simple="0" class="${smOn ? "" : "on"}" aria-pressed="${!smOn}">Full text</button><button type="button" data-simple="1" class="${smOn ? "on" : ""}" aria-pressed="${smOn}">Simpler English</button></div></div>` : ""}<div class="prose${smOn ? " is-simple" : ""}">${L.learn.map(s => `<h3>${esc(s.h)}</h3>${paras(smOn && SM[s.h] ? SM[s.h] : s.p)}${s.v ? render(s.v) : ""}${s.v2 ? render(s.v2) : ""}${s.src ? srcHTML(s.src) : ""}${s.box ? `<div class="callout ${s.box.tip ? "tip" : ""}"><h4>${esc(s.box.h)}</h4>${paras(s.box.p)}</div>` : ""}`).join("")}</div>
          <label style="display:flex;gap:10px;align-items:center;margin-top:20px;font-weight:600"><input type="checkbox" id="readok" ${r.read ? "checked" : ""} style="width:22px;height:22px"> I have read and understood this section</label>${tn("learn")}`; }
      if (k === "do") h += `<div class="stage-tag">Step 3 · Do</div><h2>Your turn</h2>${L.do.map((a, i) => `<div class="act"><h3>${esc(a.title)}</h3><p class="how">${inline(a.how || "")}</p>${a.src ? srcHTML(a.src) : ""}${(a.srcs || []).map(srcHTML).join("")}<div data-actbox="${i}"></div></div>`).join("")}${tn("do")}`;
      if (k === "check") h += `<div class="stage-tag">Step 4 · Check</div><h2>Checkpoint</h2><p>Quick questions to check you've got the key ideas. You'll see why each answer is right or wrong.</p><div id="quizbox"></div>${tn("check")}`;
      if (k === "exam") h += `<div class="stage-tag">Step 5 · Exam practice</div><h2>Mini exam practice</h2><p>A real exam-style question on this lesson. Write your answer, then use the mark scheme to mark it. Your teacher can see it and give feedback.</p><div id="exambox"></div>${L.exam2 ? `<h3 style="margin-top:28px">Second question: a different question type</h3><div id="exambox2"></div>` : ""}${tn("exam")}`;
      if (k === "review") h += `<div class="stage-tag">Step 6 · Reflect</div><h2>Reflect on what you've learned</h2>
          <div class="callout"><h4>Discussion</h4><ol>${L.review.discuss.map(d => `<li>${inline(d)}</li>`).join("")}</ol></div>
          ${L.review.task ? `<div class="callout tip"><h4>Class task</h4>${paras(L.review.task)}</div>` : ""}
          <div class="act"><h3>Back to the essential question</h3><p class="how"><b>${esc(L.eq)}</b></p>
            ${r.eq1 ? `<p class="small muted">At the start you wrote: “${esc(r.eq1)}”</p>` : ""}
            <textarea id="eq2" placeholder="Now I think… because…">${esc(r.eq2 || "")}</textarea><span class="saved"></span></div>
          <div class="act"><h3>Exit ticket</h3><p class="how">How confident do you feel about this lesson?</p>
            <div class="selfmark" id="conf">${["Lost", "Unsure", "Getting there", "Confident"].map((t, i) => `<button data-c="${i + 1}" class="${r.conf === i + 1 ? "on" : ""}" style="padding:0 12px">${t}</button>`).join("")}</div>
            <label class="f">A question I want to ask my teacher in class (optional)<input id="askq" class="inp" value="${esc(r.ask || "")}"></label></div>
          ${tn("review")}
          <div style="margin-top:20px">${r.complete ? `<span class="chip done" style="font-size:15px;padding:8px 14px">✓ Lesson complete</span>` : `<button class="btn" data-act="finish">Finish lesson</button>`}</div>`;
      h += `<div class="nextrow">${backBtn}${nextBtn || (nxt ? `<a class="btn" href="#${nxt.id}">Next lesson: ${esc(nxt.title)} →</a>` : `<a class="btn" href="#book-${b.id}">Back to the book</a>`)}</div>`;
      box.innerHTML = h;
      hydrateWiki(box);
      if (k === "do") L.do.forEach((a, i) => window.A.activity(box.querySelector(`[data-actbox="${i}"]`), a, (rec().act || {})[i], st => save({ act: { [i]: st } })));
      if (k === "check") window.A.quiz($("#quizbox"), L.check, rec().check, st => save({ check: st }));
      if (k === "think" && doNow.length) window.A.quiz($("#donowbox"), doNow, null, st => save({ donow: { score: st.score, total: st.total, done: st.done } }));
      if (k === "exam") window.A.exam($("#exambox"), L.exam, rec().exam, st => save({ exam: st }), T);
      if (k === "exam" && L.exam2) window.A.exam($("#exambox2"), L.exam2, rec().exam2, st => save({ exam2: st }), T);
      bindText("eq1"); bindText("eq2"); bindText("askq", "ask");
      const ro = $("#readok"); if (ro) ro.onchange = () => { save({ read: ro.checked }); nav("learn"); }; document.querySelectorAll("[data-simple]").forEach(b => b.onclick = () => { try { localStorage.setItem("hx_simple", b.dataset.simple); } catch (e) {} nav("learn"); });
      window.scrollTo({ top: Math.min(window.scrollY, $(".lesson-hero").offsetHeight - 60), behavior: "smooth" });
    }
    function bindText(fid, key = fid) {
      const el = $("#" + fid); if (!el) return;
      const sv = window.A.debounce(() => { save({ [key]: el.value }); const s = el.parentNode.querySelector(".saved"); if (s) { s.textContent = "✓ Saved"; setTimeout(() => s.textContent = "", 1800); } });
      el.addEventListener("input", sv);
    }
    app.onclick = async e => {
      const s = e.target.closest("[data-stage]"), g = e.target.closest("[data-go]"), c = e.target.closest("[data-c]");
      if (s) { e.preventDefault(); nav(s.dataset.stage); }
      if (g) nav(g.dataset.go);
      if (c) { save({ conf: +c.dataset.c }); app.querySelectorAll("[data-c]").forEach(x => x.classList.toggle("on", x === c)); }
      if (e.target.closest("[data-act=finish]")) {
        const r = rec(); const missing = [];
        if (!(r.check && r.check.done)) missing.push("the Checkpoint quiz");
        if (!r.conf) missing.push("the exit ticket");
        if (missing.length) { window.App.toast("Complete " + missing.join(" and ") + " first."); return; }
        await save({ complete: true, completedAt: Date.now() }); window.App.toast("Lesson complete! Well done."); nav("review");
      }
      if (e.target.closest("[data-act=present]")) { if (window.Present) window.Present.open(id); else present(true); }
      if (e.target.closest("[data-act=exitpresent]")) present(false);
      if (e.target.closest("[data-act=pnext]")) { const i = STAGES.findIndex(x => x[0] === stage); if (i < STAGES.length - 1) nav(STAGES[i + 1][0]); }
      if (e.target.closest("[data-act=pprev]")) { const i = STAGES.findIndex(x => x[0] === stage); if (i > 0) nav(STAGES[i - 1][0]); }
    };
    function present(on) {
      document.body.classList.toggle("present", on);
      let bar = $(".present-bar");
      if (on && !bar) { bar = document.createElement("div"); bar.className = "present-bar"; bar.innerHTML = `<button class="btn ghost" data-act="pprev" style="background:var(--bg)">←</button><button class="btn" data-act="pnext">→</button><button class="btn ghost" data-act="exitpresent" style="background:var(--bg)">Exit</button>`; app.appendChild(bar); try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch {} }
      if (!on) { bar && bar.remove(); try { document.fullscreenElement && document.exitFullscreen(); } catch {} }
    }
    document.onkeydown = e => { if (!document.body.classList.contains("present")) return; if (e.key === "ArrowRight") app.querySelector("[data-act=pnext]")?.click(); if (e.key === "ArrowLeft") app.querySelector("[data-act=pprev]")?.click(); if (e.key === "Escape") present(false); };
    nav(stage);
    try { // arrived from a search result: open the right step and scroll to the section
      const j = JSON.parse(sessionStorage.getItem("hx_jump") || "null");
      if (j && j.id === id) { sessionStorage.removeItem("hx_jump"); if (j.stage && j.stage !== stage) nav(j.stage);
        if (j.h) setTimeout(() => { const h = [...box.querySelectorAll("h3")].find(x => x.textContent.trim() === j.h.trim()); if (h) { h.scrollIntoView({ behavior: "smooth", block: "start" }); h.classList.add("hx-flash"); setTimeout(() => h.classList.remove("hx-flash"), 2600); } }, 250); }
    } catch (e) {}
  }

  function srcHTML(s) {
    return `<div class="src ${s.int ? "int" : ""}"><div class="lab"><b>${esc(s.label)}</b><span class="orig">${esc(s.origin)}</span></div><blockquote>${paras(s.text)}</blockquote>${s.q ? `<div class="q">${inline(s.q)}</div>` : ""}</div>`;
  }

  // ---------------- TEST ----------------
  function test(app, id) {
    const t = window.TESTS[id], b = C.books[t.book], y = C.years.find(x => x.id === b.year);
    document.body.dataset.book = t.book;
    const T = window.Store.isTeacher(), r = window.Store.item(id), save = p => window.Store.save(id, p);
    app.innerHTML = topbar([[y.name, "#" + y.id], [b.short, "#book-" + b.id], [t.title]]) + `<main>
      <section class="lesson-hero" style="padding-bottom:30px"><div class="wrap"><div class="kicker">${t.ch ? "Unit test · Chapter " + t.ch : "Full exam practice"}</div><h1>${esc(t.title)}</h1>
      <p style="opacity:.85;max-width:60ch">${esc(t.blurb || "Part A: quick-fire questions, marked instantly. Part B: exam questions your teacher will mark.")}</p></div></section>
      <div class="wrap" style="padding-top:28px;padding-bottom:60px;max-width:900px">
      ${r.feedback || r.mark ? `<div class="feedback-box"><b>Feedback from your teacher${r.mark ? " · " + esc(r.mark) : ""}</b><p style="margin:6px 0 0">${esc(r.feedback || "")}</p></div>` : ""}
      ${t.qs.length ? `<h2>Part A · Quick-fire questions</h2><div id="tq"></div>` : ""}
      <h2 style="margin-top:30px">${t.qs.length ? "Part B · " : ""}Exam questions</h2>${t.exams.map((_, i) => `<div data-tx="${i}"></div>`).join("")}
      <div class="nextrow"><a class="btn ghost" href="#book-${b.id}">← Back to the book</a><button class="btn" data-act="submit">${r.submitted ? "Submitted ✓ (update)" : "Submit to my teacher"}</button></div></div></main>` + foot();
    if (t.qs.length) window.A.quiz($("#tq"), t.qs, r.quiz, st => save({ quiz: st }));
    t.exams.forEach((x, i) => window.A.exam(app.querySelector(`[data-tx="${i}"]`), x, (window.Store.item(id).exams || {})[i], st => save({ exams: { [i]: st } }), T));
    app.onclick = async e => { if (e.target.closest("[data-act=submit]")) { await save({ submitted: true, submittedAt: Date.now(), complete: true }); window.App.toast("Submitted. Your teacher can now mark it."); e.target.textContent = "Submitted ✓ (update)"; } };
  }

  // ---------------- MY PROGRESS ----------------
  // Does a saved item (lesson, test, essay, revision, question) belong to this year's books?
  function inYear(key, yid, v) {
    const y = C.years.find(x => x.id === yid); if (!y) return true;
    let bid = null;
    if (window.LESSONS[key]) bid = window.LESSONS[key].book;
    else if (window.TESTS[key]) bid = window.TESTS[key].book;
    else if (/^(ko|rev)-/.test(key)) bid = key.split("-")[1];
    else if (key.startsWith("ask-")) { const L = v && v.lesson && window.LESSONS[v.lesson]; if (!L) return true; bid = L.book; }
    else return false;
    return y.books.includes(bid);
  }
  function progress(app) {
    document.body.dataset.book = "";
    const u = window.Store.user(), y = C.years.find(x => x.id === u.year);
    const cache = window.Store.cache;
    const bookOf = (k, v) => { if (window.LESSONS[k]) return window.LESSONS[k].book; if (window.TESTS[k]) return window.TESTS[k].book; if (/^(ko|rev)-/.test(k)) return k.split("-")[1]; if (k.startsWith("ask-") && v && v.lesson && window.LESSONS[v.lesson]) return window.LESSONS[v.lesson].book; return null; };
    const fbTitle = (k, v) => { const L = window.LESSONS[k] || window.TESTS[k]; return L ? L.title : (v.kind === "ask" ? "Your question: " + (v.q || "") : k.startsWith("ko-") ? "Chapter " + k.split("-")[2] + " enquiry essay" : k.startsWith("rev-") ? "Revision" : k); };
    const fbBox = ([k, v]) => `<div class="feedback-box"><b>${esc(fbTitle(k, v))}${v.mark ? " · " + esc(v.mark) : ""}</b><p style="margin:6px 0 0">${esc(v.feedback)}</p></div>`;
    const rows = y.books.map(bid => {
      const b = C.books[bid], ls = bookLessons(bid), ts = bookTests(bid);
      const done = ls.filter(l => status(l.id) === "done").length;
      const checks = ls.map(l => (cache[l.id] || {}).check).filter(c => c && c.done).map(c => c.score / c.total);
      const avg = checks.length ? Math.round(checks.reduce((x, c) => x + c, 0) / checks.length * 100) + "%" : "–";
      const tdone = ts.filter(t => (cache[t.id] || {}).submitted).length;
      const fb = Object.entries(cache).filter(([k, v]) => v.feedback && bookOf(k, v) === bid);
      return { b, ls, ts, done, avg, tdone, fb };
    });
    const otherFb = Object.entries(cache).filter(([k, v]) => v.feedback && k.startsWith("ask-") && !bookOf(k, v));
    app.innerHTML = topbar([["My progress"]]) + `<main><section class="pgh"><div class="wrap pgh-in">
      <div class="pgh-txt"><div class="pgh-kick">${esc(y.name)}<span></span>Your record</div><h1>My <em>progress</em></h1>
      <p>Your progress in each ${esc(y.name)} book: every lesson you finish, every quiz score and all your teacher's feedback.</p></div>
      <div class="pgh-art" aria-hidden="true">${y.books.map((bid, i) => `<figure style="--img:url('photo-book-${esc(bid)}.jpg')"><figcaption><i>${["I","II","III","IV"][C.years.flatMap(z => z.books).indexOf(bid)] || ""}</i>${esc(C.books[bid].short)}</figcaption></figure>`).join("")}</div>
      </div></section>
      <section class="band"><div class="wrap">
      <nav class="pg-jump" aria-label="Books">${rows.map(r => `<a href="#pg-${esc(r.b.id)}" data-pgjump="${esc(r.b.id)}"><b>${esc(r.b.short)}</b><span>${r.done}/${r.ls.length} lessons</span><em class="pg-bar"><i style="width:${r.ls.length ? Math.round(r.done / r.ls.length * 100) : 0}%"></i></em></a>`).join("")}</nav>
      ${rows.map(r => `<section class="pg-book" id="pg-${esc(r.b.id)}">
        <div class="chap-head"><h2 style="margin:0">${esc(r.b.short)}</h2><span class="muted">${esc(r.b.title)}</span></div>
        <div class="stats"><div class="stat"><div class="v">${r.done}<small>/${r.ls.length}</small></div><div class="k">lessons completed</div></div>
          <div class="stat"><div class="v">${r.avg}</div><div class="k">average checkpoint score</div></div>
          <div class="stat"><div class="v">${r.tdone}<small>/${r.ts.length}</small></div><div class="k">tests submitted</div></div>
          <div class="stat"><div class="v">${r.fb.length}</div><div class="k">pieces of teacher feedback</div></div></div>
        ${r.ls.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>Lesson</th><th>Status</th><th>Checkpoint</th><th>Exam self-mark</th><th>Confidence</th></tr></thead><tbody>
        ${r.ls.map(l => { const x = window.Store.item(l.id); return `<tr><td><a href="#${l.id}">${l.ch}.${l.n} ${esc(l.title)}</a></td><td>${status(l.id) === "done" ? "✓ Done" : status(l.id) === "part" ? "In progress" : "–"}</td>
          <td>${x.check && x.check.done ? x.check.score + "/" + x.check.total : "–"}</td><td>${x.exam && x.exam.self != null ? x.exam.self + "/" + x.exam.max : "–"}</td><td>${x.conf ? ["Lost", "Unsure", "Getting there", "Confident"][x.conf - 1] : "–"}</td></tr>`; }).join("")}</tbody></table></div>` : `<p class="muted">Lessons coming soon.</p>`}
        ${r.fb.length ? `<h3>Teacher feedback on ${esc(r.b.short)}</h3>${r.fb.map(fbBox).join("")}` : ""}
      </section>`).join("")}
      ${otherFb.length ? `<h2>Other replies from your teacher</h2>${otherFb.map(fbBox).join("")}` : ""}
      </div></section></main>` + foot();
    app.onclick = e => { const a = e.target.closest("[data-pgjump]"); if (!a) return; e.preventDefault(); const el = document.getElementById("pg-" + a.dataset.pgjump); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); };
  }

  window.Views = { inYear, assignTitle, assignDone, fmtDue, daysTo, login, home, year, book, lesson, test, progress, ko, rev, topbar, foot, bookLessons, bookTests, status };
})();
