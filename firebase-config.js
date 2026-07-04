/**
 * Genius Academy — NEET Portal
 * firebase-config.js
 *
 * INSTRUCTIONS:
 * Replace the values below with YOUR Firebase project's config keys.
 * You get these from: Firebase Console → Project Settings → Your apps → Web app
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey:            "AIzaSyXXXXXXXXXXXXXX",
  authDomain:        "genius-academy-neet.firebaseapp.com",
  projectId:         "genius-academy-neet",
  storageBucket:     "genius-academy-neet.appspot.com",
  messagingSenderId: "123456789012",
  appId:             "1:123456789012:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);
const db  = getFirestore(app);

export { db };
