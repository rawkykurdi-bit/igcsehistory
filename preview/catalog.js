/* Course catalogue: years → books → chapters.
   Lessons live in data/<book>/chN.js and register themselves with addLessons(). */
window.LESSONS = {};
window.TESTS = {};
window.addLessons = function (list) { list.forEach(l => { window.LESSONS[l.id] = l; }); };
window.addTests = function (list) { list.forEach(t => { window.TESTS[t.id] = t; }); };
/* Deeper content added on top of the core lessons: extra Learn sections, source work, weak-answer tasks, a second exam question */
window.DEEP = {};
window.deepen = function (o) { Object.keys(o).forEach(k => { window.DEEP[k] = Object.assign(window.DEEP[k] || {}, o[k]); }); };
window.CHAPTERS = {};
window.chapter = function (book, n, o) { window.CHAPTERS[book + "-" + n] = Object.assign({ book, n }, o); };
window.applyDeep = function () {
  Object.keys(window.DEEP).forEach(id => {
    const L = window.LESSONS[id], d = window.DEEP[id]; if (!L || L._deep) return; L._deep = true;
    (d.more || []).forEach(s => {
      let i = -1;
      if (s.after) i = L.learn.findIndex(x => x.h && x.h.toLowerCase().includes(s.after.toLowerCase()));
      if (s.before) { const j = L.learn.findIndex(x => x.h && x.h.toLowerCase().includes(s.before.toLowerCase())); if (j >= 0) i = j - 1; }
      if (i >= 0) L.learn.splice(i + 1, 0, s); else L.learn.push(s);
    });
    if (d.terms) L.terms = (L.terms || []).concat(d.terms);
    if (d.check) L.check = L.check.concat(d.check);
    if (d.sources) L.do = d.sources.map(s => Object.assign({ t: "source" }, s)).concat(L.do);
    if (d.improve) L.do = L.do.concat([Object.assign({ t: "improve" }, d.improve)]);
    if (d.exam2) L.exam2 = d.exam2;
  });
};

window.COURSE = {
  spec: "Pearson Edexcel International GCSE in History (Modular) · 4XHI1",
  years: [
    { id: "y10", name: "Year 10", unit: "Unit 1: Depth Studies (4WHI1/01)",
      blurb: "Two depth studies: Stalin's USSR and Hitler's Germany. Exam: 1 hour 30 minutes, 60 marks.",
      books: ["ussr", "germany"] },
    { id: "y11", name: "Year 11", unit: "Unit 2: Investigation and Breadth Studies (4WHI2/01)",
      blurb: "A historical investigation of the USA, 1918–41, and a breadth study of the League and the UN.",
      books: ["usa", "un"] }
  ],
  books: {
    ussr: {
      id: "ussr", year: "y10", short: "The USSR",
      title: "Dictatorship and conflict in the USSR, 1924–53",
      spec: "Unit 1 · Depth Study 5", ready: true,
      blurb: "How did Stalin win power, transform the Soviet Union and hold it in an iron grip, at a terrible human cost?",
      examFormat: "depth",
      chapters: [
        { n: 1, title: "The leadership struggle, 1924–29", pages: "2–20" },
        { n: 2, title: "Five Year Plans and collectivisation", pages: "20–42" },
        { n: 3, title: "Purges, show trials, the cult of Stalin and the revision of history", pages: "43–67" },
        { n: 4, title: "Life in the Soviet Union, 1924–41", pages: "68–86" },
        { n: 5, title: "The Second World War and after, 1941–53", pages: "87–110" }
      ]
    },
    germany: {
      id: "germany", year: "y10", short: "Hitler's Germany",
      title: "Germany: development of dictatorship, 1918–45",
      spec: "Unit 1 · Depth Study 3", ready: true,
      blurb: "From the Kaiser's abdication to the fall of the Third Reich: how did democracy collapse into dictatorship?",
      examFormat: "depth",
      chapters: [
        { n: 1, title: "The establishment of the Weimar Republic and its early problems", pages: "2–23" },
        { n: 2, title: "The recovery of Germany, 1924–29", pages: "24–38" },
        { n: 3, title: "The rise of Hitler and the Nazis to January 1933", pages: "39–59" },
        { n: 4, title: "Nazi Germany, 1933–39", pages: "60–92" },
        { n: 5, title: "Germany and the occupied territories during the Second World War", pages: "93–110" }
      ]
    },
    usa: {
      id: "usa", year: "y11", short: "The USA",
      title: "The USA, 1918–41",
      spec: "Unit 2 · Historical Investigation A3", ready: true,
      blurb: "Boom, bust and the New Deal: how did America change between the wars?",
      examFormat: "investigation",
      chapters: [
        { n: 1, title: "The Roaring Twenties", pages: "2–26" },
        { n: 2, title: "Increased social tensions in the 1920s", pages: "27–48" },
        { n: 3, title: "The USA in Depression, 1929–33", pages: "49–70" },
        { n: 4, title: "Roosevelt and the New Deal, 1933–41", pages: "71–90" },
        { n: 5, title: "Opposition to the New Deal", pages: "91–110" }
      ]
    },
    un: {
      id: "un", year: "y11", short: "The League & the UN",
      title: "The changing role of international organisations: the League and the UN, 1919–c2011",
      spec: "Unit 2 · Breadth Study B5", ready: true,
      blurb: "Can international organisations keep the peace? A century of hope, failure and change.",
      examFormat: "breadth",
      chapters: [
        { n: 1, title: "The creation and successes of the League, 1919–29", pages: "2–21" },
        { n: 2, title: "The League challenged, 1930–39", pages: "22–43" },
        { n: 3, title: "Setting up the United Nations Organisation and its work to 1964", pages: "44–67" },
        { n: 4, title: "The UN challenged, 1967–89", pages: "68–87" },
        { n: 5, title: "The UN at bay, 1990–2011", pages: "88–115" }
      ]
    }
  }
};
