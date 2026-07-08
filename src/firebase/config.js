import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const hasFirebaseValues = Object.values(firebaseConfig).every(
  (value) => typeof value === 'string' && value.length > 0
);

let app = null;
let firebaseEnabled = false;

if (hasFirebaseValues) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    firebaseEnabled = true;
  } catch (error) {
    console.warn('Firebase initialization failed:', error.message);
  }
}

export { firebaseEnabled };
export const auth = firebaseEnabled ? getAuth(app) : null;
export const googleProvider = firebaseEnabled ? new GoogleAuthProvider() : null;
export const db = firebaseEnabled ? getFirestore(app) : null;
export const storage = firebaseEnabled ? getStorage(app) : null;

export default app;
