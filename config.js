/* ============================================================
   APP SETTINGS — the only file you need to edit to go live.
   ============================================================ */
window.APP_CONFIG = {
  schoolName: "The British International School of Sulaymaniyah",
  appName: "IGCSE History",
  pathway: "Global Studies Pathway",
  tagline: "Where ambition meets opportunity",
  crest: "img/bis-crest.png",
  qualification: "Pearson Edexcel International GCSE (9–1) · History (Modular) · 4XHI1",
  teacher: { name: "Rawky Kamal", label: "Taught by", photo: "img/teacher.jpg" },

  /* 1) FIREBASE (free). Paste the config object from
        Firebase console → Project settings → Your apps → Web app.
        Leave apiKey empty to run in "demo mode": accounts and
        progress are then kept only on the device being used. */
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },

  /* 2) TEACHERS — anyone who signs in with one of these emails
        gets the teacher dashboard, teacher notes and answers.
        (Also add each email as a document id in the Firestore
        collection "teachers" — see README.) */
  teacherEmails: ["rawkykurdi@gmail.com"],

  /* 3) CLASS CODES — students need the code for their year group
        to create an account. Change these each year. */
  classCodes: { y10: "Y10-HISTORY", y11: "Y11-HISTORY" },

  /* Demo mode only: code that turns a demo account into a teacher. */
  demoTeacherCode: "TEACHER-DEMO"
};
