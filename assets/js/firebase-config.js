/** Explore Vizag Firebase client configuration. Public web config only. */
export const FIREBASE_CONFIG = Object.freeze({
  apiKey: "AIzaSyB_sp32cR0uJuFVSea3RFdJragmKHxZkAY",
  authDomain: "explore-vizag.firebaseapp.com",
  projectId: "explore-vizag",
  storageBucket: "explore-vizag.firebasestorage.app",
  messagingSenderId: "416417302953",
  appId: "1:416417302953:web:6a8001a4d3a20c55dedcb8",
  measurementId: "G-ETB613VKXP"
});

export function isFirebaseConfigured() {
  return Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.appId);
}

let cachedServices = null;
let servicesPromise = null;
export async function getFirebaseServices() {
  if (!isFirebaseConfigured()) return { configured:false, app:null, auth:null, db:null, storage:null };
  if (cachedServices) return cachedServices;
  if (servicesPromise) return servicesPromise;
  servicesPromise = (async () => {
    const [appMod, authMod, firestoreMod, storageMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js')
    ]);
    const app = appMod.getApps().find(x => x.name === '[DEFAULT]') || appMod.initializeApp(FIREBASE_CONFIG);
    cachedServices = { configured:true, app, auth:authMod.getAuth(app), db:firestoreMod.getFirestore(app), storage:storageMod.getStorage(app), authMod, firestoreMod, storageMod };
    return cachedServices;
  })();
  try { return await servicesPromise; } catch (e) { servicesPromise = null; throw e; }
}
