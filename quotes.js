/* Rotating history quotes: home card, footer and loading screen */
window.QUOTES = [
  { text: "History is the witness of the times, the light of truth, the life of memory and the teacher of life.", author: "Cicero", source: "De Oratore, 55 BC" },
  { text: "To be ignorant of what occurred before you were born is to remain always a child.", author: "Cicero", source: "Orator, 46 BC" },
  { text: "Those who cannot remember the past are condemned to repeat it.", author: "George Santayana", source: "The Life of Reason, 1905" },
  { text: "History is an unending dialogue between the present and the past.", author: "E. H. Carr", source: "What Is History?, 1961" },
  { text: "History is philosophy teaching by examples.", author: "Dionysius of Halicarnassus", source: "often attributed to Thucydides" },
  { text: "That men do not learn very much from the lessons of history is the most important of all the lessons of history.", author: "Aldous Huxley", source: "Collected Essays, 1959" },
  { text: "History doesn't repeat itself, but it often rhymes.", author: "Mark Twain", source: "attributed" },
  { text: "The good historian is like the giant of the fairy tale. He knows that wherever he catches the scent of human flesh, there his quarry lies.", author: "Marc Bloch", source: "The Historian's Craft, 1949" },
  { text: "History is for human self-knowledge… the only clue to what man can do is what man has done.", author: "R. G. Collingwood", source: "The Idea of History, 1946" },
  { text: "History, despite its wrenching pain, cannot be unlived, but if faced with courage, need not be lived again.", author: "Maya Angelou", source: "On the Pulse of Morning, 1993" },
  { text: "You have to know the past to understand the present.", author: "Carl Sagan", source: "attributed" },
  { text: "We are not makers of history. We are made by history.", author: "Martin Luther King Jr.", source: "Strength to Love, 1963" },
  { text: "The farther backward you can look, the farther forward you are likely to see.", author: "Winston Churchill", source: "attributed, 1944" },
  { text: "Study the past if you would define the future.", author: "Confucius", source: "attributed" },
  { text: "History is a gallery of pictures in which there are few originals and many copies.", author: "Alexis de Tocqueville", source: "The Old Regime and the Revolution, 1856" },
  { text: "If you don't know history, then you don't know anything. You are a leaf that doesn't know it is part of a tree.", author: "Michael Crichton", source: "Timeline, 1999" },
  { text: "The past is never dead. It's not even past.", author: "William Faulkner", source: "Requiem for a Nun, 1951" },
  { text: "History is not a burden on the memory but an illumination of the soul.", author: "Lord Acton", source: "Inaugural lecture, 1895" },
  { text: "A people without the knowledge of their past history, origin and culture is like a tree without roots.", author: "Marcus Garvey", source: "attributed" },
  { text: "History is the version of past events that people have decided to agree upon.", author: "Napoleon Bonaparte", source: "attributed" },
  { text: "Each age tries to form its own conception of the past. Each age writes the history of the past anew with reference to the conditions uppermost in its own time.", author: "Frederick Jackson Turner", source: "The Significance of History, 1891" },
  { text: "Who controls the past controls the future. Who controls the present controls the past.", author: "George Orwell", source: "Nineteen Eighty-Four, 1949" },
  { text: "History is who we are and why we are the way we are.", author: "David McCullough", source: "" },
  { text: "In history, a great volume is unrolled for our instruction, drawing the materials of future wisdom from the past errors and infirmities of mankind.", author: "Edmund Burke", source: "Reflections on the Revolution in France, 1790" },
  { text: "History is the study of change over time, and it covers all aspects of human society.", author: "Peter N. Stearns", source: "Why Study History?, 1998" }
];

window.Quotes = (function () {
  const Q = window.QUOTES, KEY = "hx_quote_last";
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  let last = parseInt(get(KEY), 10);
  // A random index that is never the one shown last time (also across page refreshes)
  function next(exclude) {
    const avoid = exclude != null ? exclude : last;
    let i; do { i = Math.floor(Math.random() * Q.length); } while (Q.length > 1 && i === avoid);
    return i;
  }
  function pickMain() { const i = next(); last = i; set(KEY, String(i)); return i; }
  // Short quotes only, for one-line spots; never the same as the card on screen
  function pickShort() {
    const pool = Q.map((q, i) => i).filter(i => Q[i].text.length <= 95 && i !== last);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const cite = q => q.author + (q.source ? ", " + q.source : "");
  const size = q => q.text.length > 130 ? "q-long" : q.text.length > 80 ? "q-mid" : "q-short";
  return { list: Q, pickMain, pickShort, cite, size, get last() { return last; } };
})();

// Loading screen line
(function () {
  const el = document.getElementById("bootq"); if (!el) return;
  const q = window.QUOTES[window.Quotes.pickShort()];
  el.innerHTML = "";
  const t = document.createElement("q"); t.textContent = q.text;
  const a = document.createElement("span"); a.textContent = q.author;
  el.append(t, a);
})();
