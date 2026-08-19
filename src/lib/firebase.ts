import type { FirebaseApp } from 'firebase/app'
import type { Auth } from 'firebase/auth'
import type { Firestore } from 'firebase/firestore'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

/**
 * These values are public by design — they ship in every Firebase web app and
 * are visible in the bundle. Access is controlled by Firestore security rules
 * and App Check, never by hiding the key. See firestore.rules.
 */
export const firebaseEnabled = Boolean(config.apiKey && config.projectId)

/** The single address allowed to read the lead collection. */
export const ADVISOR_EMAIL = import.meta.env.VITE_ADVISOR_EMAIL ?? ''

let appPromise: Promise<{ app: FirebaseApp; db: Firestore; auth: Auth }> | null = null

/**
 * Loaded on demand so the ~120KB Firebase SDK stays out of the initial chunk —
 * the public survey only pays for it at submit time.
 */
export function getFirebase() {
  if (!firebaseEnabled) throw new Error('Firebase is not configured.')
  if (!appPromise) {
    appPromise = (async () => {
      const [{ initializeApp, getApps, getApp }, { getFirestore }, { getAuth }] = await Promise.all([
        import('firebase/app'),
        import('firebase/firestore'),
        import('firebase/auth'),
      ])
      const app = getApps().length ? getApp() : initializeApp(config)

      // App Check blocks writes from anywhere that isn't your deployed origin.
      const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY
      if (siteKey) {
        const { initializeAppCheck, ReCaptchaV3Provider } = await import('firebase/app-check')
        initializeAppCheck(app, {
          provider: new ReCaptchaV3Provider(siteKey),
          isTokenAutoRefreshEnabled: true,
        })
      }

      return { app, db: getFirestore(app), auth: getAuth(app) }
    })()
  }
  return appPromise
}
