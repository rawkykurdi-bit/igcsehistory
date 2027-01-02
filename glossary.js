/* Key terms in Sorani Kurdish and Arabic: tap a term's button to see the translation. */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "hx_gloss_all";
  const allOn = () => { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } };
  function line(t) {
    const g = (window.GLOSS || {})[t]; if (!g) return "";
    return `<div class="gl-tr" hidden><span lang="ckb" dir="rtl"><small>کوردی</small>${esc(g[0])}</span><span lang="ar" dir="rtl"><small>العربية</small>${esc(g[1])}</span></div>`;
  }
  function decorate(dl) {
    if (dl.dataset.gl) return; dl.dataset.gl = "1";
    let n = 0;
    dl.querySelectorAll("dt").forEach(dt => {
      const t = dt.textContent.trim(); if (!(window.GLOSS || {})[t]) return;
      const dd = dt.nextElementSibling; if (!dd || dd.tagName !== "DD") return;
      n++;
      const b = document.createElement("button");
      b.type = "button"; b.className = "gl-btn"; b.setAttribute("aria-expanded", "false");
      b.setAttribute("aria-label", "Show " + t + " in Kurdish and Arabic"); b.innerHTML = "کو · ع";
      dt.appendChild(b); dd.insertAdjacentHTML("beforeend", line(t));
      b.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); const tr = dd.querySelector(".gl-tr"); const on = tr.hidden; tr.hidden = !on; b.setAttribute("aria-expanded", on); b.classList.toggle("on", on); });
    });
    if (!n) return;
    const bar = document.createElement("div"); bar.className = "gl-bar";
    bar.innerHTML = `<button type="button" class="gl-all">${allOn() ? "Hide" : "Show"} Kurdish &amp; Arabic</button>`;
    dl.parentNode.insertBefore(bar, dl);
    const set = on => { dl.querySelectorAll(".gl-tr").forEach(x => x.hidden = !on); dl.querySelectorAll(".gl-btn").forEach(x => { x.classList.toggle("on", on); x.setAttribute("aria-expanded", on); }); bar.firstChild.textContent = (on ? "Hide" : "Show") + " Kurdish & Arabic"; };
    if (allOn()) set(true);
    bar.firstChild.addEventListener("click", () => { const on = !allOn(); try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {} document.querySelectorAll("dl.terms[data-gl]").forEach(d => { d.querySelectorAll(".gl-tr").forEach(x => x.hidden = !on); d.querySelectorAll(".gl-btn").forEach(x => x.classList.toggle("on", on)); }); document.querySelectorAll(".gl-all").forEach(x => x.textContent = (on ? "Hide" : "Show") + " Kurdish & Arabic"); });
  }
  const scan = () => document.querySelectorAll("dl.terms:not([data-gl])").forEach(decorate);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", scan);
})();
