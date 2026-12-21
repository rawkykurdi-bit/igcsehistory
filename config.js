/* ============================================================
   APP SETTINGS — the only file you need to edit to go live.
   ============================================================ */
window.APP_CONFIG = {
  schoolName: "The British International School of Sulaymaniyah",
  appName: "IGCSE History",
  pathway: "Global Studies Pathway",
  tagline: "Where ambition meets opportunity",
  crest: "bis-crest.png",
  shield: "bis-shield.png",
  qualification: "Pearson Edexcel International GCSE (9–1) · History (Modular) · 4XHI1",
  teacher: { name: "Rawky Kamal", label: "Taught by", photo: "teacher.jpg" },

  /* 1) FIREBASE (free). Paste the config object from
        Firebase console → Project settings → Your apps → Web app.
        Leave apiKey empty to run in "demo mode": accounts and
        progress are then kept only on the device being used. */
  firebase: {
    apiKey: "AIzaSyB5DQk21s7UJjJ3W08-79ky-LOxDSJ0AOI",
    authDomain: "igcsehistory.firebaseapp.com",
    projectId: "igcsehistory",
    storageBucket: "igcsehistory.firebasestorage.app",
    messagingSenderId: "520866941528",
    appId: "1:520866941528:web:a1ed3d13269272acaa182d"
  },

  /* 2) TEACHERS — anyone who signs in with one of these emails
        gets the teacher dashboard, teacher notes and answers.
        (Also add each email as a document id in the Firestore
        collection "teachers" — see README.) */
  teacherEmails: ["rawkykurdi@gmail.com"],

  /* 3) CLASS CODES — students need the code for their year group
        to create an account. Change these each year. */
  classCodes: {
    y10: ["Y10-HISTORY", "BIS-HX10-K7Q"],
    y11: ["Y11-HISTORY", "BIS-HX11-M4R"]
  },

  /* GUEST CODES — let someone try the app with just a code, no account.
     Their work is saved on their own device only and does not appear
     in your dashboard. Change or delete these to stop guest access. */
  guestCodes: { y10: "GUEST-Y10", y11: "GUEST-Y11" },

  /* Demo mode only: code that turns a demo account into a teacher. */
  demoTeacherCode: "TEACHER-DEMO"
};
