import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

// Check if Firebase is properly configured (not using placeholder values)
export const isFirebaseConfigured =
  apiKey &&
  apiKey !== "" &&
  apiKey !== "YOUR_FIREBASE_API_KEY" &&
  projectId &&
  projectId !== "" &&
  projectId !== "YOUR_PROJECT_ID";

const firebaseConfig = {
  apiKey: apiKey,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: projectId,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase safely — only if config is real
let app, auth, db, googleProvider;

if (isFirebaseConfigured) {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
  googleProvider = new GoogleAuthProvider();
} else {
  // Provide null stubs so imports don't crash
  app = null;
  auth = null;
  db = null;
  googleProvider = null;
}

export { app, auth, db, googleProvider };
