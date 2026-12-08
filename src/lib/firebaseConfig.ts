import { initializeApp, getApps, getApp, type FirebaseApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from "firebase/storage";

// Firebase web config is public-identifying (not a secret). Security comes from
// Firebase rules + App Check. Configure via NEXT_PUBLIC_FIREBASE_* env vars; do
// NOT hardcode project credentials in source.
const firebaseConfig: FirebaseOptions = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

function assertFirebaseConfig(config: FirebaseOptions): asserts config is FirebaseOptions & { apiKey: string; projectId: string; appId: string } {
    const missing: string[] = [];
    if (!config.apiKey) missing.push('NEXT_PUBLIC_FIREBASE_API_KEY');
    if (!config.projectId) missing.push('NEXT_PUBLIC_FIREBASE_PROJECT_ID');
    if (!config.appId) missing.push('NEXT_PUBLIC_FIREBASE_APP_ID');
    if (missing.length > 0) {
        throw new Error(`Firebase config missing env vars: ${missing.join(', ')}`);
    }
}

let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let storage: FirebaseStorage;

try {
    assertFirebaseConfig(firebaseConfig);
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
} catch (error) {
    console.error("Firebase initialization failed:", error);
}

// @ts-ignore
export { app, auth, db, storage };
