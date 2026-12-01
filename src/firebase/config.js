/**
 * Configurazione Firebase per SUV Venetian Beads
 * ==============================================
 * Come attivare Firebase reale:
 * 1. Crea un progetto nella Console Firebase (https://console.firebase.google.com).
 * 2. Abilita:
 *    - Authentication (Provider Email/Password) e crea l'utente admin.
 *    - Cloud Firestore (collezione "products").
 *    - Firebase Storage (per le immagini dei prodotti nella cartella "products/").
 * 3. Sostituisci i valori segnaposto qui sotto con le tue credenziali reali
 *    (oppure usa variabili d'ambiente Vite: import.meta.env.VITE_FIREBASE_API_KEY, ecc.).
 *
 * Finché i valori restano segnaposto ("YOUR_..."), l'applicazione utilizza
 * automaticamente la modalità Demo locale basata su localStorage, così da poter
 * testare subito galleria, modal e area Admin.
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// 👉 INSERISCI QUI LE TUE CREDENZIALI FIREBASE REALI
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'YOUR_FIREBASE_API_KEY',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT_ID.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_MESSAGING_SENDER_ID',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || 'YOUR_FIREBASE_APP_ID',
};

/**
 * Verifica automaticamente se le credenziali Firebase reali sono state configurate.
 */
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith('YOUR_') &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith('YOUR_')
);

let app = null;
let auth = null;
let db = null;
let storage = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
}

export { app, auth, db, storage };
