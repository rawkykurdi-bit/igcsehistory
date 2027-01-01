# IGCSE History: student & teacher app

A study app for **Pearson Edexcel International GCSE History (Modular), 4XHI1**.
Students sign in, choose **Year 10** or **Year 11**, pick a book and work through the lessons in book order.
Teachers see every student's progress, read their answers and give feedback.

- **Year 10 (Unit 1, Depth Studies):** Dictatorship and conflict in the USSR, 1924–53 *(30 lessons, 5 unit tests, full exam practice)* · Germany: development of dictatorship, 1918–45 *(coming next)*
- **Year 11 (Unit 2):** The USA, 1918–41 *(coming)* · The changing role of international organisations, 1919–c2011 *(coming)*

Every lesson follows the same six steps:

1. **Think:** an essential question (in the style of McTighe & Wiggins, *Essential Questions*) and a starter. Students write a first answer.
2. **Learn:** student-friendly text that follows the book's page order, with timelines, charts, comparison panels and archive photos.
3. **Do:** interactive activities (card sorts, ordering, ranking, matching, tables, written tasks), saved automatically.
4. **Check:** a checkpoint quiz with instant feedback.
5. **Exam practice:** a Part (a), (b) or (c) question in the Unit 1 format, with tips, the mark scheme, self-marking and a model answer.
6. **In class:** discussion questions and a class task, a return to the essential question, and an exit ticket. Then the student presses **Finish lesson**.

Signed-in teachers also see **teacher notes** and can use **Present in class**, a full-screen, step-by-step mode for the board (arrow keys move between steps).

---

## 1. Put it on GitHub Pages (about 10 minutes)

1. Sign in to GitHub as **polamahmud** and create a new **public** repository, for example `igcse-history`.
2. Click **Add file → Upload files** and drag in *everything in this folder* (keep the `css`, `js` and `data` folders as they are). Commit.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
4. After a minute the app is live at **https://polamahmud.github.io/igcse-history/**.

At this point it runs in **demo mode**: it works, but accounts and progress are saved only on the device being used. Step 2 turns on real accounts.

## 2. Turn on real accounts and progress tracking (Firebase, free)

1. Go to <https://console.firebase.google.com>, click **Add project**, name it (e.g. `bis-history`). Google Analytics is not needed.
2. **Authentication → Get started → Sign-in method → Email/Password → Enable.**
3. **Authentication → Settings → Authorized domains → Add domain:** `polamahmud.github.io`
4. **Firestore Database → Create database →** choose a location near you (e.g. `europe-west`) → start in **production mode**.
5. **Firestore → Rules:** delete what's there, paste in the contents of `firestore.rules`, and click **Publish**.
6. **Firestore → Data → Start collection:** collection ID `teachers`. Add one document per teacher, with the **teacher's email as the document ID** (no fields needed; add any field such as `name` if the console insists).
7. **Project settings (⚙️) → Your apps → Web (</>)**: register an app, then copy the `firebaseConfig` values.
8. Open `js/config.js` and:
   - paste the values into `firebase: { … }`
   - put your teacher email(s) in `teacherEmails`
   - set the class codes students will use, e.g. `y10: "Y10-HISTORY"`
9. Upload the changed `js/config.js` to GitHub. Done.

> The Firebase web config is not a secret: it is designed to be public. Your data is protected by the rules in step 5.

**How students join:** they open the site, choose **Create account**, and enter their name, email, password, year group and the class code you give them.
**Forgotten passwords:** the *Forgot password?* button sends a reset email (live mode only).

## 3. Using the teacher dashboard

Sign in with a teacher email, then click **Teacher dashboard**:

- **Progress grid:** every student × every lesson and test, coloured by completion and checkpoint score. Click any cell to read that student's essential-question answers, activities, exam answer and self-mark, then write a mark and comment. The student sees your feedback at the top of the lesson and on their **My progress** page.
- **Lessons the class found hardest:** lowest checkpoint averages and confidence scores.
- **Waiting for your feedback:** exam answers and submitted tests you haven't marked yet.
- **Questions students want to ask in class:** from the lesson exit tickets.
- **Student records:** tap a student to see everything they have done in both books, with dates, scores, every written answer and your feedback. It is all stored on the website; nothing needs to be downloaded.

## 4. Files

All files sit together at the top level of the repository (no folders).

```
index.html                 the app shell
app.css                    all styles (book colours: search "data-book")
config.js                  ← your settings (Firebase, teachers, class codes, school details)
store.js                   accounts + saving (Firebase, or demo mode)
views.js                   student screens and dashboard
teacher.js                 teacher dashboard
activities.js              sorts, quizzes, exam practice, etc.
visuals.js, art.js, maps.js built-in charts, illustrations and maps (no internet images)
world-50m.json, us-states.json, d3-*.js, topojson-client.min.js   map data and map drawing
catalog.js                 years, books, chapters
ussr-ch1–5.js, ussr-tests.js   Year 10 · USSR
de-ch1–5.js,   de-tests.js     Year 10 · Germany
usa-ch1–5.js,  usa-tests.js    Year 11 · USA
un-ch1–5.js,   un-tests.js     Year 11 · League & UN
*-deep-*.js                 extra depth for each book: more content, source work, a second exam
                           question, weak answers to mark, and chapter knowledge organisers
TEACHER-CHECKLIST.md       facts to check before teaching, and known textbook errors
bis-crest.png, teacher.jpg     school crest and teacher photo
firestore.rules            database security rules
```

**Editing a lesson:** open the chapter file (e.g. `de-ch2.js`). Each lesson is a block with `eq` (essential question), `learn`, `do`, `check`, `exam` and `review`. Change the text, save, and upload. Use `**bold**` for key words.

## Notes

- Lessons are written in original, student-friendly language and follow the page order of the Pearson student books. They don't reproduce the books' text or scanned images. Book page references are shown on every lesson so students can read alongside.
- Every map, chart and illustration is drawn by the app itself, so nothing depends on outside websites.
- Extracts marked *"written for this course"* are practice extracts in the style of the exam, not quotations from real historians.
