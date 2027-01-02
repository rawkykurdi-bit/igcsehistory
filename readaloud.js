/* Read aloud: reads the lesson text using the device's own voice (no internet service needed).
   Highlights the paragraph being read; play, pause, stop and speed. */
(function () {
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) return;
  let parts = [], idx = 0, playing = false, paused = false, rate = 1, box = null;
  const ICON = {
    play: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>',
    ear: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>'
  };
  function voice() {
    const vs = synth.getVoices(), en = vs.filter(v => /^en/i.test(v.lang));
    return en.find(v => /en-GB/i.test(v.lang) && /natural|google|daniel|serena|libby|sonia/i.test(v.name)) || en.find(v => /en-GB/i.test(v.lang)) || en[0] || null;
  }
  function collect(prose) {
    return [...prose.querySelectorAll("h3, p, li, figcaption, .callout, dd, dt")]
      .filter(el => !el.closest(".ra-bar, label, button, .nextrow, .callout p, .callout li") || el.matches(".callout"))
      .filter(el => !(el.matches("li") && el.closest(".callout")))
      .map(el => ({ el, text: el.innerText.replace(/\s+/g, " ").trim() }))
      .filter(x => x.text.length > 1);
  }
  function mark(i) {
    document.querySelectorAll(".ra-on").forEach(e => e.classList.remove("ra-on"));
    const p = parts[i]; if (!p) return;
    p.el.classList.add("ra-on");
    const r = p.el.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight - 40) p.el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function speak(i) {
    if (i >= parts.length) { stop(); return; }
    idx = i; mark(i);
    const u = new SpeechSynthesisUtterance(parts[i].text);
    const v = voice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
    u.rate = rate;
    u.onend = () => { if (playing && !paused) speak(idx + 1); };
    u.onerror = e => { if (e.error !== "interrupted" && e.error !== "canceled") stop(); };
    synth.speak(u);
  }
  function draw() {
    if (!box) return;
    box.querySelector("[data-ra=play]").innerHTML = (playing && !paused ? ICON.pause + "<span>Pause</span>" : ICON.play + `<span>${paused ? "Resume" : "Listen to this lesson"}</span>`);
    box.querySelector("[data-ra=stop]").hidden = !playing;
    box.querySelector("[data-ra=rate]").hidden = !playing;
    box.classList.toggle("on", playing);
  }
  function play() {
    const prose = document.querySelector("#stagebox .prose"); if (!prose) return;
    if (playing && !paused) { paused = true; synth.pause(); draw(); return; }
    if (paused) { paused = false; synth.resume(); if (!synth.speaking) speak(idx); draw(); return; }
    parts = collect(prose); if (!parts.length) return;
    synth.cancel(); playing = true; paused = false; speak(0); draw();
  }
  function stop() { playing = false; paused = false; synth.cancel(); document.querySelectorAll(".ra-on").forEach(e => e.classList.remove("ra-on")); draw(); }
  function mount() {
    const prose = document.querySelector("#stagebox .prose");
    if (!prose || prose.querySelector(".ra-bar")) return;
    if (!location.hash.match(/^#[a-z]+-\d+-\d+$/)) return; // lessons only
    stop();
    box = document.createElement("div"); box.className = "ra-bar";
    box.innerHTML = `<button type="button" class="ra-play" data-ra="play"></button><button type="button" class="ra-stop" data-ra="stop" aria-label="Stop reading" hidden>${ICON.stop}</button>
      <button type="button" class="ra-rate" data-ra="rate" hidden aria-label="Reading speed">1×</button><span class="ra-ico" aria-hidden="true">${ICON.ear}</span>`;
    const tag = prose.querySelector(".stage-tag");
    (tag ? tag.nextSibling : prose.firstChild) ? prose.insertBefore(box, tag ? tag.nextSibling : prose.firstChild) : prose.appendChild(box);
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-ra]"); if (!b) return;
      if (b.dataset.ra === "play") play();
      if (b.dataset.ra === "stop") stop();
      if (b.dataset.ra === "rate") { rate = rate === 1 ? 0.85 : rate === 0.85 ? 1.15 : 1; b.textContent = rate + "×"; if (playing && !paused) { synth.cancel(); speak(idx); } }
    });
    draw();
  }
  const app = document.getElementById("app");
  new MutationObserver(() => { if (!document.querySelector("#stagebox .prose .ra-bar")) { if (playing) stop(); mount(); } }).observe(app, { childList: true, subtree: true });
  window.addEventListener("hashchange", stop);
  if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = () => {};
  window.ReadAloud = { play, stop };
})();
