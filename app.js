/* Router + boot */
(function () {
  const app = document.getElementById("app");
  const App = {
    toast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2800); },
    route() {
      document.body.classList.remove("present"); document.onkeydown = null; app.onclick = app.onsubmit = null;
      document.getElementById("modal").hidden = true;
      const h = (location.hash || "#home").slice(1);
      if (!window.Store.user()) return window.Views.login(app);
      try {
        if (h === "home" || h === "") return window.Views.home(app);
        if (h === "y10" || h === "y11") return window.Views.year(app, h);
        if (h.startsWith("book-") && window.COURSE.books[h.slice(5)]) return window.Views.book(app, h.slice(5));
        let m = h.match(/^ko-([a-z]+)-(\d+)$/); if (m && window.CHAPTERS[m[1] + "-" + m[2]]) return window.Views.ko(app, m[1], +m[2]);
        m = h.match(/^rev-([a-z]+)$/); if (m && window.COURSE.books[m[1]]) return window.Views.rev(app, m[1]);
        if (window.LESSONS[h]) return window.Views.lesson(app, h);
        if (window.TESTS[h]) return window.Views.test(app, h);
        if (h === "teacher") return window.Teacher.dashboard(app);
        if (h.startsWith("student-")) return window.Teacher.student(app, h.slice(8));
        if (h === "progress") return window.Views.progress(app);
        if (h === "cards" && window.Cards) return window.Cards.view(app);
        m = h.match(/^weekly-(y1[01])$/); if (m && window.Reports) return window.Reports.weekly(app, m[1]);
        if (h.startsWith("card-") && window.Reports) return window.Reports.card(app, h.slice(5));
        window.Views.home(app);
      } catch (e) { console.error(e); app.innerHTML = `<div class="wrap" style="padding:40px"><h2>Something went wrong</h2><p>${window.V.esc(e.message)}</p><a class="btn" href="#home">Home</a></div>`; }
      finally { window.scrollTo(0, 0); }
    }
  };
  window.App = App;
  document.addEventListener("click", async e => {
    if (e.target.closest("[data-act=logout]")) { await window.Store.signOut(); location.hash = "#home"; App.route(); }
  });
  window.addEventListener("hashchange", () => App.route());
  if (window.applyDeep) window.applyDeep();
  window.Store.init().then(() => App.route()).catch(e => { app.innerHTML = `<div class="wrap" style="padding:40px"><h2>Couldn't start</h2><p>${window.V.esc(e.message)}</p></div>`; });
})();
