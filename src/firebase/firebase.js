import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNlNq7dj2WvTBTruUf_6OdHX4fF3CHrII",
  authDomain: "decision-deck-b3c3c.firebaseapp.com",
  projectId: "decision-deck-b3c3c",
  storageBucket: "decision-deck-b3c3c.firebasestorage.app",
  messagingSenderId: "512340819179",
  appId: "1:512340819179:web:c3d93aaa56ff8ebd2dd2ae"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Firebase services
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
