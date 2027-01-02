/* "Download for e-reader": EPUB and PDF reading editions of each book, with how-to steps per device. */
(function () {
  const { esc } = window.V;
  const C = window.COURSE;
  const file = (bid, ext) => `reading/${bid}-reading-edition.${ext}`;
  const nice = (bid, ext) => `IGCSE History - ${C.books[bid].short.replace(/&/g, "and")}.${ext}`;
  function open(bid) {
    const b = C.books[bid]; if (!b) return;
    const m = document.getElementById("modal");
    m.innerHTML = `<div class="box er" role="dialog" aria-modal="true" aria-labelledby="er-h"><button class="wn-x" data-erx aria-label="Close">×</button>
      <div class="wn-kick">Reading edition</div><h3 id="er-h">${esc(b.short)} for your e-reader</h3>
      <p class="er-lead">Every lesson in this book as an e-book: the essential question, the lesson text, photographs, maps and diagrams, key terms, <em>Why it matters today</em>, and the Check questions with answers at the back.</p>
      <div class="er-files">
        <a class="er-file" href="${file(bid, "epub")}" download="${esc(nice(bid, "epub"))}"><b>EPUB</b><span>Kindle, PocketBook, Kobo, phones and tablets. The text resizes to fit your screen.</span></a>
        <a class="er-file" href="${file(bid, "pdf")}" download="${esc(nice(bid, "pdf"))}"><b>PDF</b><span>reMarkable and other devices you write on. Fixed pages you can annotate.</span></a>
      </div>
      <details class="er-how"><summary>Kindle</summary><ol><li>Download the <b>EPUB</b>.</li><li>Go to <b>amazon.com/sendtokindle</b> on your computer or phone and sign in to your Amazon account.</li><li>Drag the file in (or use the Send to Kindle app). It appears in your Kindle library within a few minutes.</li></ol></details>
      <details class="er-how"><summary>PocketBook</summary><ol><li>Download the <b>EPUB</b>.</li><li>Connect your PocketBook to your computer with its USB cable and copy the file into the <b>Books</b> folder, or send it with the <b>PocketBook Cloud</b> or <b>Send-to-PocketBook</b> email.</li></ol></details>
      <details class="er-how"><summary>reMarkable</summary><ol><li>Download the <b>PDF</b>.</li><li>Open the <b>reMarkable app</b> on your computer or phone (or my.remarkable.com) and drag the file in. It syncs to your tablet, where you can write notes on the pages.</li></ol></details>
      <p class="small muted" style="margin:14px 0 0">For your own study only: please don't share or upload these files. Quizzes, activities, tests and your progress stay on the website and app.</p></div>`;
    m.hidden = false;
    const x = () => { m.hidden = true; m.onclick = null; document.removeEventListener("keydown", k); };
    const k = e => { if (e.key === "Escape") x(); };
    m.onclick = e => { if (e.target === m || e.target.closest("[data-erx]")) x(); };
    document.addEventListener("keydown", k);
    setTimeout(() => { const f = m.querySelector(".er-file"); if (f) f.focus(); }, 20);
  }
  document.addEventListener("click", e => { const b = e.target.closest("[data-ereader]"); if (b) { e.preventDefault(); open(b.dataset.ereader); } });
  window.EReader = { open };
})();
