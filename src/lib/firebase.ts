import { initializeApp, type FirebaseApp } from "firebase/app";
import { getAnalytics, type Analytics } from "firebase/analytics";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCJGA9ya-TBv-zsGZ4uCW0PFSoUq7lnaFE",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "prepxinfotech-40938.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "prepxinfotech-40938",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "prepxinfotech-40938.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "735569209495",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:735569209495:web:d1c7e331a21d884559e1d2",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-EFWF44RPMD",
};

const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

export const app: FirebaseApp | null = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const analytics: Analytics | null =
  app && typeof window !== "undefined" && firebaseConfig.measurementId ? getAnalytics(app) : null;
export const db: Firestore | null = app ? getFirestore(app) : null;
