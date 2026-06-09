// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from 'firebase/firestore';

// const firebaseConfig = {
// apiKey: "AIzaSyAnVGtSXtXkyzxooxhrjW84NLSzJtCsCzc",
//     authDomain: "investrix-d1cb4.firebaseapp.com",
//     projectId: "investrix-d1cb4",
//     storageBucket: "investrix-d1cb4.firebasestorage.app",
//     messagingSenderId: "962901734016",
//     appId: "1:962901734016:web:ca330cfe407c619d8eec65",
//     // measurementId: "G-98FDPZQ55X"
// };

// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getFirestore(app);

// export  {auth ,  db};



// import { initializeApp, getApps, getApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from 'firebase/firestore';

// const firebaseConfig = {
//     apiKey: "AIzaSyAnVGtSXtXkyzxooxhrjW84NLSzJtCsCzc",
//     authDomain: "investrix-d1cb4.firebaseapp.com",
//     projectId: "investrix-d1cb4",
//     storageBucket: "investrix-d1cb4.firebasestorage.app",
//     messagingSenderId: "962901734016",
//     appId: "1:962901734016:web:ca330cfe407c619d8eec65",
// };

// // Next.js 15 / Turbopack Safe Initialization
// const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// const auth = getAuth(app);
// const db = getFirestore(app);

// export { auth, db };



// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAnVGtSXtXkyzxooxhrjW84NLSzJtCsCzc",
    authDomain: "investrix-d1cb4.firebaseapp.com",
    projectId: "investrix-d1cb4",
    storageBucket: "investrix-d1cb4.firebasestorage.app",
    messagingSenderId: "962901734016",
    appId: "1:962901734016:web:ca330cfe407c619d8eec65",
};

// Singleton pattern: Check if app exists before initializing
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;