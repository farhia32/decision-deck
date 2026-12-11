import { initializeApp } from 'firebase/app'
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyBNlNq7dj2WvTBTruUf_6OdHX4fF3CHrII",
  authDomain: "decision-deck-b3c3c.firebaseapp.com",
  projectId: "decision-deck-b3c3c",
  storageBucket: "decision-deck-b3c3c.firebasestorage.app",
  messagingSenderId: "512340819179",
  appId: "1:512340819179:web:c3d93aaa56ff8ebd2dd2ae"
};


export const app = initializeApp(firebaseConfig)

initializeAppCheck(app, {
  provider: new ReCaptchaV3Provider('YOUR_RECAPTCHA_V3_SITE_KEY'),
  isTokenAutoRefreshEnabled: true
})

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

