/* Feedback notifications for students: a bell with a count in the top bar, a message when new
   feedback arrives, and a panel listing it. Checks for new feedback when the page opens, every
   two minutes while it is open, and whenever the student comes back to the tab. */
(function () {
  const { esc } = window.V;
  const SEEN = "fb-seen";               // one record per student: { [itemId]: fbAt they have seen }
  const S = () => window.Store;
  const isStudent = () => { const u = S() && S().user(); return !!u && u.role !== "teacher"; };
  const seen = () => (S().item(SEEN).ids) || {};
  const title = (k, v) => { const L = window.LESSONS[k] || window.TESTS[k]; return L ? L.title : v.kind === "ask" ? "Your question: " + (v.q || "") : k.startsWith("ko-") ? "Chapter " + k.split("-")[2] + " enquiry essay" : k.startsWith("rev-") ? "Revision" : k; };
  const where = (k, v) => window.LESSONS[k] || window.TESTS[k] ? "#" + k : k.startsWith("ko-") ? "#" + k : k.startsWith("rev-") ? "#" + k : "#progress";
  function list() {
    const sn = seen();
    return Object.entries(S().cache).filter(([k, v]) => k !== SEEN && v && v.feedback && v.fbAt)
      .map(([k, v]) => ({ k, v, isNew: (sn[k] || 0) < v.fbAt })).sort((a, b) => b.v.fbAt - a.v.fbAt);
  }
  const unread = () => list().filter(x => x.isNew);

  function badge() {
    const n = isStudent() ? unread().length : 0;
    document.querySelectorAll(".tb-bell").forEach(b => {
      b.classList.toggle("has", n > 0);
      const c = b.querySelector(".tb-badge"); if (c) c.textContent = n > 9 ? "9+" : n || "";
      b.setAttribute("aria-label", n ? `${n} new message${n === 1 ? "" : "s"} from your teacher` : "Messages from your teacher");
    });
    document.title = (n ? `(${n}) ` : "") + "IGCSE History";
  }

  function markSeen(items) {
    const ids = Object.assign({}, seen());
    items.forEach(x => { ids[x.k] = x.v.fbAt; });
    S().save(SEEN, { ids });
  }

  function open() {
    const all = list(), fresh = all.filter(x => x.isNew);
    const m = document.getElementById("modal");
    const when = t => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " + new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    const row = x => `<a class="nf-item${x.isNew ? " new" : ""}" href="${where(x.k, x.v)}" data-nfgo>
        <span class="nf-top"><b>${esc(title(x.k, x.v))}</b>${x.isNew ? `<em>New</em>` : ""}</span>
        ${x.v.mark ? `<span class="nf-mark">Mark: ${esc(x.v.mark)}</span>` : ""}
        <span class="nf-text">${esc(x.v.feedback)}</span>
        <span class="nf-when">${when(x.v.fbAt)}</span></a>`;
    m.innerHTML = `<div class="box nf" role="dialog" aria-modal="true" aria-labelledby="nf-h"><button class="wn-x" data-nfx aria-label="Close">×</button>
      <div class="wn-kick">From your teacher</div><h3 id="nf-h">${fresh.length ? `${fresh.length} new message${fresh.length === 1 ? "" : "s"}` : "Messages"}</h3>
      ${all.length ? `<div class="nf-list">${all.slice(0, 30).map(row).join("")}</div>` : `<p class="muted">No feedback yet. When your teacher marks your work or answers a question, it will appear here.</p>`}</div>`;
    m.hidden = false;
    const x = () => { m.hidden = true; m.onclick = null; document.removeEventListener("keydown", k); };
    const k = e => { if (e.key === "Escape") x(); };
    m.onclick = e => { if (e.target === m || e.target.closest("[data-nfx]") || e.target.closest("[data-nfgo]")) x(); };
    document.addEventListener("keydown", k);
    if (fresh.length) { markSeen(fresh); badge(); }
    setTimeout(() => { const b = m.querySelector("[data-nfx]"); if (b) b.focus(); }, 20);
  }

  // fetch only the teacher's fields from the server and merge them in, so nothing the student is doing is overwritten
  let busy = false, toldThisSession = false;
  async function check(quietIfNone) {
    if (busy || !isStudent() || document.hidden) return;
    busy = true;
    try {
      const before = new Set(unread().map(x => x.k + ":" + x.v.fbAt));
      const items = await S().backend.getItems();
      for (const id in items) {
        const s = items[id]; if (!s) continue;
        if (id === SEEN) { const cur = S().cache[SEEN] || {}; if (!cur.ids || Object.keys(s.ids || {}).length > Object.keys(cur.ids).length) S().cache[SEEN] = Object.assign({}, cur, s); continue; }
        if (s.fbAt && s.fbAt !== (S().cache[id] || {}).fbAt) S().cache[id] = Object.assign({}, S().cache[id], { feedback: s.feedback, mark: s.mark, fbAt: s.fbAt });
      }
      const now = unread(), added = now.filter(x => !before.has(x.k + ":" + x.v.fbAt));
      badge();
      if (added.length && toldThisSession) tell(added.length, true);
      else if (now.length && !toldThisSession && !quietIfNone) tell(now.length, false);
      if (now.length) toldThisSession = true;
    } catch (e) { console.warn(e); }
    busy = false;
  }
  function tell(n, justNow) {
    const t = document.getElementById("toast");
    t.innerHTML = `<button class="nf-toast" data-nfopen>${justNow ? "Your teacher just sent you" : "You have"} ${n} new message${n === 1 ? "" : "s"}. <u>Open</u></button>`;
    t.classList.add("on", "nf-on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on", "nf-on"), 9000);
    // also a system notification if the student allowed them and the tab is in the background
    try { if (justNow && document.hidden && "Notification" in window && Notification.permission === "granted") new Notification("IGCSE History", { body: `Your teacher sent you ${n} new message${n === 1 ? "" : "s"}.`, icon: "icon-192.png" }); } catch (e) {}
  }

  document.addEventListener("click", e => {
    if (e.target.closest("[data-nfopen]")) { e.preventDefault(); const t = document.getElementById("toast"); t.classList.remove("on", "nf-on"); open(); }
  });
  // after every page draw, refresh the count in the top bar
  new MutationObserver(() => badge()).observe(document.getElementById("app"), { childList: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(true); });
  setInterval(() => check(true), 120000);
  let started = false;
  const start = () => { if (started || !S() || !S().backend) return; started = true; setTimeout(() => check(false), 1500); };
  const wait = setInterval(() => { if (isStudent()) { clearInterval(wait); start(); } }, 1000);

  window.Notify = { open, badge, check, unread, SEEN };
})();
