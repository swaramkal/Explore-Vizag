/**
 * Explore Vizag — Dedicated Firebase Configuration
 * IMPORTANT:
 * 1. Use a separate Firebase project exclusively for Explore Vizag.
 * 2. NEVER use or modify the ADZUMEX Firebase project.
 * 3. NEVER place private service-account keys, admin passwords, or secret tokens here.
 *    Public Firebase web config values are safe for frontend use when protected by
 *    Firestore Security Rules, Storage Security Rules, and Auth Custom Claims.
 */

export const FIREBASE_CONFIG = {
  apiKey: "REPLACE_WITH_EXPLORE_VIZAG_API_KEY",
  authDomain: "REPLACE_WITH_EXPLORE_VIZAG_PROJECT_ID.firebaseapp.com",
  projectId: "REPLACE_WITH_EXPLORE_VIZAG_PROJECT_ID",
  storageBucket: "REPLACE_WITH_EXPLORE_VIZAG_PROJECT_ID.appspot.com",
  messagingSenderId: "REPLACE_WITH_SENDER_ID",
  appId: "REPLACE_WITH_APP_ID"
};

export function isFirebaseConfigured() {
  return (
    FIREBASE_CONFIG.apiKey &&
    !FIREBASE_CONFIG.apiKey.startsWith("REPLACE_WITH_") &&
    FIREBASE_CONFIG.projectId &&
    !FIREBASE_CONFIG.projectId.startsWith("REPLACE_WITH_")
  );
}

let cachedServices = null;

/**
 * Lazily initializes Firebase v10 modular SDK from gstatic CDN when configured.
 * Falls back cleanly when running before Firebase project credentials are added.
 */
export async function getFirebaseServices() {
  if (!isFirebaseConfigured()) {
    return { configured: false, app: null, auth: null, db: null, storage: null };
  }
  if (cachedServices) return cachedServices;

  const [
    { initializeApp, getApps },
    authMod,
    firestoreMod,
    storageMod
  ] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"),
    import("https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js")
  ]);

  const app = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
  const auth = authMod.getAuth(app);
  const db = firestoreMod.getFirestore(app);
  const storage = storageMod.getStorage(app);

  cachedServices = {
    configured: true,
    app,
    auth,
    db,
    storage,
    authMod,
    firestoreMod,
    storageMod
  };
  return cachedServices;
}
