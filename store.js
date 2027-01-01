/* Store: accounts + progress.
   - "cloud" mode: Firebase Auth + Firestore (when APP_CONFIG.firebase.apiKey is set)
   - "demo" mode: everything kept in this browser (localStorage, or memory if blocked)

   Data model (both modes):
     users/{uid}                    { name, email, year, role, created }
     progress/{uid}/items/{itemId}  { ...lesson or test record, updated, feedback?, mark? }
*/
(function () {
  const CFG = window.APP_CONFIG;
  const FB_VER = "10.12.2";
  // any class code or guest code for a year is accepted; the code decides the year
  const codesFor = y => [].concat((CFG.classCodes || {})[y] || [], (CFG.guestCodes || {})[y] || []).map(x => String(x).trim().toUpperCase());
  const yearForCode = code => { const c = (code || "").trim().toUpperCase(); return c ? ["y10", "y11"].find(y => codesFor(y).includes(c)) : null; };
  const isTeacherEmail = e => CFG.teacherEmails.map(x => x.toLowerCase()).includes((e || "").toLowerCase());

  // ---------- safe local storage ----------
  const mem = {};
  const ls = {
    get(k) { try { const v = localStorage.getItem(k); return v == null ? (mem[k] ?? null) : v; } catch { return mem[k] ?? null; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch {} },
    del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch {} }
  };
  const jget = (k, d) => { try { return JSON.parse(ls.get(k)) ?? d; } catch { return d; } };
  const jset = (k, v) => ls.set(k, JSON.stringify(v));

  async function sha(s) {
    try {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
    } catch { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return "x" + h; }
  }

  // ---------- DEMO backend ----------
  const demo = {
    mode: "demo",
    async init() { const uid = ls.get("hx_session"); this.user = uid ? (jget("hx_users", {})[uid] || null) : null; },
    current() { return this.user; },
    async signUp({ name, email, password, year, code, teacherCode }) {
      const users = jget("hx_users", {});
      email = email.trim().toLowerCase();
      if (Object.values(users).some(u => u.email === email)) throw new Error("An account with this email already exists on this device. Sign in instead.");
      const role = (teacherCode && teacherCode === CFG.demoTeacherCode) || isTeacherEmail(email) ? "teacher" : "student";
      if (role === "student" && !CFG.openSignup) { const cy = yearForCode(code); if (!cy) throw new Error("That class code isn't right. Check it and try again."); year = cy; }
      const uid = "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      users[uid] = { uid, name: name.trim(), email, year, role, created: Date.now(), pw: await sha(email + "|" + password) };
      jset("hx_users", users); ls.set("hx_session", uid); this.user = users[uid]; return this.user;
    },
    async signIn(email, password) {
      email = email.trim().toLowerCase();
      const users = jget("hx_users", {});
      const u = Object.values(users).find(x => x.email === email);
      if (!u || u.pw !== await sha(email + "|" + password)) throw new Error("Email or password is not right.");
      ls.set("hx_session", u.uid); this.user = u; return u;
    },
    async signOut() { ls.del("hx_session"); this.user = null; },
    async resetPassword() { throw new Error("Password reset works once the app is connected to Firebase. In demo mode, create a new account."); },
    async getItems(uid) { return jget("hx_p_" + (uid || this.user.uid), {}); },
    async saveItem(id, patch) {
      const k = "hx_p_" + this.user.uid, all = jget(k, {});
      all[id] = Object.assign({}, all[id], patch, { updated: Date.now() }); jset(k, all); return all[id];
    },
    async listStudents() { return Object.values(jget("hx_users", {})).filter(u => u.role === "student").map(({ pw, ...u }) => u); },
    async listAssignments() { return Object.values(jget("hx_assign", {})); },
    async saveAssignment(a) { const all = jget("hx_assign", {}); a.id = a.id || "a" + Date.now().toString(36); all[a.id] = a; jset("hx_assign", all); return a; },
    async deleteAssignment(id) { const all = jget("hx_assign", {}); delete all[id]; jset("hx_assign", all); },
    async saveFeedback(uid, id, fb) {
      const k = "hx_p_" + uid, all = jget(k, {});
      all[id] = Object.assign({}, all[id], fb, { fbAt: Date.now() }); jset(k, all);
    }
  };

  // ---------- CLOUD backend (Firebase) ----------
  const cloud = {
    mode: "cloud",
    async init() {
      const base = `https://www.gstatic.com/firebasejs/${FB_VER}/`;
      const [appM, authM, fsM] = await Promise.all([
        import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")
      ]);
      this.A = authM; this.F = fsM;
      const app = appM.initializeApp(CFG.firebase);
      this.auth = authM.getAuth(app);
      this.db = fsM.getFirestore(app);
      await new Promise(res => {
        const off = authM.onAuthStateChanged(this.auth, async fbUser => { off(); await this._load(fbUser); res(); });
      });
    },
    async _load(fbUser) {
      if (!fbUser) { this.user = null; return; }
      const { doc, getDoc } = this.F;
      const snap = await getDoc(doc(this.db, "users", fbUser.uid));
      let d = snap.exists() ? snap.data() : null;
      if (!d) { // sign-up was interrupted before the profile was written: finish it, so the teacher can see this student
        const email = (fbUser.email || "").toLowerCase(), kept = jget("hx_signup_" + email, {});
        d = { name: kept.name || email, email, year: kept.year || "y10", role: "student", created: Date.now() };
        if (!isTeacherEmail(email)) try { await this.F.setDoc(doc(this.db, "users", fbUser.uid), d); ls.del("hx_signup_" + email); } catch (e) { console.warn(e); }
      }
      this.user = Object.assign({ uid: fbUser.uid }, d, { role: isTeacherEmail(fbUser.email) ? "teacher" : (d.role === "teacher" ? "teacher" : "student") });
    },
    current() { return this.user; },
    async signUp({ name, email, password, year, code }) {
      const teacher = isTeacherEmail(email);
      if (!teacher && !CFG.openSignup) { const cy = yearForCode(code); if (!cy) throw new Error("That class code isn't right. Check it and try again."); year = cy; }
      if (!/^y1[01]$/.test(year || "")) throw new Error("Choose your year group.");
      const cred = await this.A.createUserWithEmailAndPassword(this.auth, email.trim(), password).catch(e => { throw new Error(nice(e)); });
      const { doc, setDoc } = this.F;
      const prof = { name: name.trim(), email: email.trim().toLowerCase(), year, role: teacher ? "teacher" : "student", created: Date.now() };
      jset("hx_signup_" + prof.email, { name: prof.name, year: prof.year });
      await setDoc(doc(this.db, "users", cred.user.uid), prof);
      ls.del("hx_signup_" + prof.email);
      this.user = Object.assign({ uid: cred.user.uid }, prof); return this.user;
    },
    async signIn(email, password) {
      const cred = await this.A.signInWithEmailAndPassword(this.auth, email.trim(), password).catch(e => { throw new Error(nice(e)); });
      await this._load(cred.user); return this.user;
    },
    async signOut() { await this.A.signOut(this.auth); this.user = null; },
    async resetPassword(email) { await this.A.sendPasswordResetEmail(this.auth, email.trim()).catch(e => { throw new Error(nice(e)); }); },
    async getItems(uid) {
      const { collection, getDocs } = this.F, out = {};
      const qs = await getDocs(collection(this.db, "progress", uid || this.user.uid, "items"));
      qs.forEach(d => { out[d.id] = d.data(); }); return out;
    },
    async saveItem(id, patch) {
      const { doc, setDoc } = this.F;
      const data = Object.assign({}, clean(patch), { updated: Date.now() });
      delete data.feedback; delete data.mark; delete data.fbAt; // only teachers write these
      await setDoc(doc(this.db, "progress", this.user.uid, "items", id), data, { merge: true }); return data;
    },
    async listStudents() {
      const { collection, getDocs, query, where } = this.F, out = [];
      const qs = await getDocs(query(collection(this.db, "users"), where("role", "==", "student")));
      qs.forEach(d => out.push(Object.assign({ uid: d.id }, d.data()))); return out;
    },
    async saveFeedback(uid, id, fb) {
      const { doc, setDoc } = this.F;
      await setDoc(doc(this.db, "progress", uid, "items", id), Object.assign({}, fb, { fbAt: Date.now() }), { merge: true });
    },
    async listAssignments() {
      const { collection, getDocs } = this.F, out = [];
      const qs = await getDocs(collection(this.db, "assignments"));
      qs.forEach(d => out.push(Object.assign({ id: d.id }, d.data()))); return out;
    },
    async saveAssignment(a) {
      const { collection, doc, setDoc } = this.F;
      const ref = a.id ? doc(this.db, "assignments", a.id) : doc(collection(this.db, "assignments"));
      const data = clean(Object.assign({}, a)); delete data.id;
      await setDoc(ref, data); return Object.assign({ id: ref.id }, data);
    },
    async deleteAssignment(id) { const { doc, deleteDoc } = this.F; await deleteDoc(doc(this.db, "assignments", id)); }
  };
  function clean(o) { return JSON.parse(JSON.stringify(o)); }
  function nice(e) {
    const c = (e && e.code) || "";
    if (c.includes("email-already")) return "An account with this email already exists. Sign in instead.";
    if (c.includes("weak-password")) return "Choose a password of at least 6 characters.";
    if (c.includes("invalid-email")) return "That email address doesn't look right.";
    if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found")) return "Email or password is not right.";
    if (c.includes("too-many")) return "Too many tries. Wait a minute and try again.";
    return (e && e.message) || "Something went wrong. Please try again.";
  }

  // ---------- GUEST backend (code only, no account; saved on this device) ----------
  const guest = {
    mode: "guest", user: null,
    async init() { this.user = jget("hx_guest", null); },
    current() { return this.user; },
    async signOut() { ls.del("hx_guest"); this.user = null; },
    async getItems() { return jget("hx_p_guest_" + this.user.year, {}); },
    async saveItem(id, patch) {
      const k = "hx_p_guest_" + this.user.year, all = jget(k, {});
      all[id] = Object.assign({}, all[id], patch, { updated: Date.now() }); jset(k, all); return all[id];
    },
    async listStudents() { return []; }, async saveFeedback() {},
    async listAssignments() { return []; }
  };

  // ---------- unsent work: a copy stays on the device until the cloud confirms it ----------
  const FB_KEYS = ["feedback", "mark", "fbAt"];
  const pendKey = uid => "hx_pend_" + uid;
  const pend = {
    all: uid => jget(pendKey(uid), {}),
    add(uid, id, rec) { const p = this.all(uid), at = Date.now(); p[id] = { at, rec }; jset(pendKey(uid), p); return at; },
    done(uid, id, at) { const p = this.all(uid); if (p[id] && p[id].at <= at) { delete p[id]; Object.keys(p).length ? jset(pendKey(uid), p) : ls.del(pendKey(uid)); } }
  };
  const warnUnsaved = () => window.App && window.App.toast("Not saved online yet. Your work is kept on this device and will be sent when the connection is back.");

  // ---------- public Store ----------
  const Store = {
    backend: null, cache: {}, // cache of current user's items
    async init() {
      if (ls.get("hx_guest")) { this.backend = guest; await guest.init(); if (guest.current()) { await this.refresh(); return; } }
      const useCloud = !!(CFG.firebase && CFG.firebase.apiKey);
      this.backend = useCloud ? cloud : demo;
      try { await this.backend.init(); }
      catch (e) { console.warn("Cloud init failed, using demo mode", e); this.backend = demo; this.cloudFailed = true; await demo.init(); }
      if (this.backend.current()) await this.refresh();
    },
    get mode() { return this.backend.mode; },
    user() { return this.backend.current(); },
    isTeacher() { const u = this.user(); return !!u && u.role === "teacher"; },
    async refresh() {
      try { this.cache = await this.backend.getItems(); } catch (e) { console.warn(e); this.cache = {}; }
      this.sendPending();
    },
    // send anything that didn't reach the cloud last time (unless newer work is already there)
    sendPending() {
      if (this.backend !== cloud || !cloud.user) return;
      const uid = cloud.user.uid, p = pend.all(uid);
      for (const id in p) {
        const { at, rec } = p[id], cur = this.cache[id] || {};
        if ((cur.updated || 0) >= at) { pend.done(uid, id, at); continue; }
        const mine = Object.assign({}, rec); FB_KEYS.forEach(k => delete mine[k]);
        this.cache[id] = Object.assign({}, cur, mine);
        cloud.saveItem(id, mine).then(() => pend.done(uid, id, at)).catch(e => console.warn(e));
      }
    },
    async signUp(d) { const u = await this.backend.signUp(d); this.cache = {}; return u; },
    async signIn(e, p) { const u = await this.backend.signIn(e, p); await this.refresh(); return u; },
    async signOut() {
      const wasGuest = this.backend === guest;
      await this.backend.signOut(); this.cache = {};
      if (wasGuest) { const useCloud = !!(CFG.firebase && CFG.firebase.apiKey); this.backend = useCloud ? cloud : demo; try { await this.backend.init(); } catch (e) { this.backend = demo; await demo.init(); } }
    },
    async guestIn(code) {
      const c = (code || "").trim().toUpperCase(), codes = CFG.guestCodes || {};
      const year = Object.keys(codes).find(y => (codes[y] || "").toUpperCase() === c);
      if (!c || !year) throw new Error("That guest code isn't right. Check it and try again.");
      const u = { uid: "guest-" + year, name: "Guest", year, role: "student", guest: true };
      jset("hx_guest", u); this.backend = guest; guest.user = u; await this.refresh(); return u;
    },
    resetPassword(e) { return this.backend.resetPassword(e); },
    item(id) { return this.cache[id] || {}; },
    async save(id, patch) {
      // deep-merge "answers"-style objects so partial saves keep earlier work
      const cur = this.cache[id] || {}, next = Object.assign({}, cur);
      if (patch.complete && !cur.complete && !cur.completedAt) patch = Object.assign({}, patch, { completedAt: Date.now() });
      if (patch.quiz && patch.quiz.done && !(cur.quiz && cur.quiz.done) && !cur.completedAt) patch = Object.assign({}, patch, { completedAt: Date.now() });
      for (const k in patch) next[k] = (patch[k] && typeof patch[k] === "object" && !Array.isArray(patch[k]) && cur[k] && typeof cur[k] === "object") ? Object.assign({}, cur[k], patch[k]) : patch[k];
      this.cache[id] = next;
      if (this.backend !== cloud) { try { await this.backend.saveItem(id, next); return true; } catch (e) { console.warn(e); return false; } }
      const uid = cloud.user.uid, at = pend.add(uid, id, next), slow = setTimeout(warnUnsaved, 8000);
      try { await cloud.saveItem(id, next); pend.done(uid, id, at); return true; }
      catch (e) { console.warn(e); warnUnsaved(); return false; }
      finally { clearTimeout(slow); }
    },
    students() { return this.backend.listStudents(); },
    itemsFor(uid) { return this.backend.getItems(uid); },
    feedback(uid, id, fb) { return this.backend.saveFeedback(uid, id, fb); },
    async assignments(year, strict) { try { const a = await this.backend.listAssignments(); return a.filter(x => !year || x.year === year).sort((p, q) => (p.due || "").localeCompare(q.due || "")); } catch (e) { if (strict) throw e; console.warn(e); return []; } },
    saveAssignment(a) { return this.backend.saveAssignment(a); },
    deleteAssignment(id) { return this.backend.deleteAssignment(id); }
  };
  window.addEventListener("online", () => Store.backend && Store.sendPending());
  window.Store = Store;
})();
