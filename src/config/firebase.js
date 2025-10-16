import { initializeApp } from "firebase/app";
import { getAuth,signInWithEmailAndPassword, createUserWithEmailAndPassword,onAuthStateChanged ,signOut } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyB7lOtPbG18N96nSkMApU9DLl9Heb6o6TE",
  authDomain: "react-base-fbe93.firebaseapp.com",
  projectId: "react-base-fbe93",
  storageBucket: "react-base-fbe93.firebasestorage.app",
  messagingSenderId: "251194317530",
  appId: "1:251194317530:web:e152f9f48440220de563e3",
  measurementId: "G-BY8604QGPE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {auth,createUserWithEmailAndPassword,signInWithEmailAndPassword,onAuthStateChanged ,signOut }