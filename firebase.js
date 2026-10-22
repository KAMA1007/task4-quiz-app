// Firebase (loaded from the official CDN, so no npm / bundler is needed)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
         signInWithPopup, GoogleAuthProvider, updateProfile, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, query, orderBy, limit, getDocs, where, serverTimestamp }
         from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyAMUS79qoE5K8D1rn_L_YL-f-6njueniIQ",
  authDomain: "quiz-app-8886b.firebaseapp.com",
  projectId: "quiz-app-8886b",
  storageBucket: "quiz-app-8886b.firebasestorage.app",
  messagingSenderId: "1085671430129",
  appId: "1:1085671430129:web:80426014401ea6f13bd650",
});
const auth = getAuth(app);
const db = getFirestore(app);
const fire = u => window.dispatchEvent(new CustomEvent("authchange", { detail: u }));

window.QuizCloud = {
  async signUp(name, email, pw) {
    const c = await createUserWithEmailAndPassword(auth, email, pw);
    await updateProfile(c.user, { displayName: name });
    fire(auth.currentUser);                       // refresh so the new display name shows
  },
  signIn: (email, pw) => signInWithEmailAndPassword(auth, email, pw),
  google: () => signInWithPopup(auth, new GoogleAuthProvider()),
  signOut: () => signOut(auth),

  async saveScore(e) {
    const r = await addDoc(collection(db, "scores"), {
      uid: auth.currentUser.uid, name: e.name, topic: e.topic, score: e.score,
      correct: e.correct, total: e.total, date: e.date, createdAt: serverTimestamp(),
    });
    return r.id;
  },
  async topScores() {
    const s = await getDocs(query(collection(db, "scores"), orderBy("score", "desc"), limit(10)));
    return s.docs.map(d => ({ id: d.id, ...d.data() }));
  },
  async myScores() {
    const s = await getDocs(query(collection(db, "scores"), where("uid", "==", auth.currentUser.uid), limit(50)));
    return s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => b.score - a.score).slice(0, 10);
  },
};

onAuthStateChanged(auth, fire);
