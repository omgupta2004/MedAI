
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBraGMfWlHVEG9sohSBdeA8cZwizFon1eE",
  authDomain: "medai-consult-36n20.firebaseapp.com",
  projectId: "medai-consult-36n20",
  storageBucket: "medai-consult-36n20.firebasestorage.app",
  messagingSenderId: "633575743367",
  appId: "1:633575743367:web:621002d3750a083bc33d22",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
