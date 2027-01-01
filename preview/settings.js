/* Display settings: theme, text size, reading font, line spacing, reduced motion. Saved on this device. */
(function () {
  const KEY = "ih-display";
  const DEF = { theme: "system", size: "m", font: "default", spacing: "normal", motion: "full" };
  function load() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { return Object.assign({}, DEF); } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function apply(s) {
    const r = document.documentElement;
    if (s.theme === "system") r.removeAttribute("data-theme"); else r.setAttribute("data-theme", s.theme);
    r.dataset.size = s.size; r.dataset.font = s.font; r.dataset.spacing = s.spacing; r.dataset.motion = s.motion;
  }
  let S = load(); apply(S);
  window.Display = { get: () => S, set(k, v) { S[k] = v; save(S); apply(S); render(); }, reset() { S = Object.assign({}, DEF); save(S); apply(S); render(); } };

  const OPTS = [
    ["theme", "Appearance", [["system", "Automatic"], ["light", "Light"], ["dark", "Dark"]]],
    ["size", "Text size", [["s", "Small"], ["m", "Normal"], ["l", "Large"], ["xl", "Extra large"]]],
    ["font", "Reading font", [["default", "Standard"], ["readable", "Easy-read"]]],
    ["spacing", "Line spacing", [["normal", "Normal"], ["relaxed", "Relaxed"]]],
    ["motion", "Animations", [["full", "On"], ["reduced", "Off"]]]
  ];
  let panel, btn;
  function render() {
    if (!panel) return;
    panel.querySelector(".ds-body").innerHTML = OPTS.map(([k, label, opts]) =>
      `<div class="ds-row"><span class="ds-l">${label}</span><div class="ds-seg" role="radiogroup" aria-label="${label}">${opts.map(([v, t]) =>
        `<button type="button" role="radio" aria-checked="${S[k] === v}" class="${S[k] === v ? "on" : ""}" data-k="${k}" data-v="${v}">${t}</button>`).join("")}</div></div>`).join("") +
      `<button type="button" class="ds-reset" data-reset>Reset to default</button>`;
  }
  function build() {
    btn = document.createElement("button");
    btn.className = "ds-btn"; btn.type = "button"; btn.setAttribute("aria-label", "Display settings"); btn.title = "Display settings";
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16a5 5 0 0 0 5-5c0-4.42-4.03-8-9-8zm-5.5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>`;
    panel = document.createElement("div");
    panel.className = "ds-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Display settings");
    panel.innerHTML = `<div class="ds-head"><b>Display</b><button type="button" class="ds-x" aria-label="Close">×</button></div><div class="ds-body"></div>`;
    document.body.append(btn, panel);
    render();
    btn.addEventListener("click", () => { panel.hidden = !panel.hidden; });
    panel.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.classList.contains("ds-x")) { panel.hidden = true; return; }
      if (b.hasAttribute("data-reset")) { window.Display.reset(); return; }
      if (b.dataset.k) window.Display.set(b.dataset.k, b.dataset.v);
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape") panel.hidden = true; });
    document.addEventListener("click", e => { if (!panel.hidden && !panel.contains(e.target) && !btn.contains(e.target)) panel.hidden = true; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
