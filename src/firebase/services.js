/**
 * Servizi Firebase (Auth, Firestore, Storage) con fallback automatico locale.
 * ============================================================================
 * - Se `isFirebaseConfigured` è true (credenziali reali inserite in config.js),
 *   tutte le chiamate usano Firebase Auth, Cloud Firestore e Firebase Storage.
 * - Se `isFirebaseConfigured` è false (modalità Demo locale), le stesse funzioni
 *   operano in modo trasparente tramite localStorage e compressione locale delle
 *   immagini, mantenendo identica l'API per l'intera app React.
 */

import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  orderBy,
  query,
  writeBatch,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth, db, storage, isFirebaseConfigured } from './config';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

const PRODUCTS_COLLECTION = 'products';
const LOCAL_PRODUCTS_KEY = 'suv_venetian_beads_products_v1';
const LOCAL_AUTH_KEY = 'suv_venetian_beads_demo_admin';
export const DEMO_ADMIN_PASSWORD = 'admin123';
export const DEMO_ADMIN_EMAIL = 'admin@suvvenetianbeads.it';

/* -------------------------------------------------------------------------- */
/*  Helpers modalità locale (localStorage + compressione immagini)            */
/* -------------------------------------------------------------------------- */

function readLocalProducts() {
  try {
    const raw = localStorage.getItem(LOCAL_PRODUCTS_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
      return [...INITIAL_PRODUCTS];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }
    return [];
  } catch {
    return [...INITIAL_PRODUCTS];
  }
}

function writeLocalProducts(products) {
  try {
    localStorage.setItem(LOCAL_PRODUCTS_KEY, JSON.stringify(products));
  } catch (err) {
    console.warn('Spazio localStorage esaurito:', err);
    throw new Error(
      'Spazio di archiviazione locale esaurito. Prova a caricare un’immagine più leggera o collega Firebase Storage.'
    );
  }
}

/**
 * Ridimensiona e comprime un file immagine in JPEG Data URL (usato solo in modalità demo
 * locale così da non saturare localStorage). Con Firebase Storage viene caricato il file originale.
 */
function compressImageToDataUrl(file, maxWidth = 1280, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Impossibile leggere il file selezionato.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato immagine non valido.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* -------------------------------------------------------------------------- */
/*  1. FIREBASE AUTH                                                          */
/* -------------------------------------------------------------------------- */

export async function loginAdmin(email, password) {
  if (isFirebaseConfigured && auth) {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return {
      uid: credential.user.uid,
      email: credential.user.email || email,
      mode: 'firebase',
    };
  }

  // Modalità Demo locale
  if (password.trim() === DEMO_ADMIN_PASSWORD) {
    const demoUser = {
      uid: 'demo-admin',
      email: email?.trim() || DEMO_ADMIN_EMAIL,
      mode: 'demo',
    };
    sessionStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(demoUser));
    return demoUser;
  }

  throw new Error('Password non corretta. In modalità demo usa: admin123');
}

export async function logoutAdmin() {
  if (isFirebaseConfigured && auth) {
    await signOut(auth);
    return;
  }
  sessionStorage.removeItem(LOCAL_AUTH_KEY);
}

export function subscribeToAuthState(callback) {
  if (isFirebaseConfigured && auth) {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        callback({ uid: user.uid, email: user.email || '', mode: 'firebase' });
      } else {
        callback(null);
      }
    });
  }

  // Modalità Demo locale
  try {
    const saved = sessionStorage.getItem(LOCAL_AUTH_KEY);
    callback(saved ? JSON.parse(saved) : null);
  } catch {
    callback(null);
  }
  return () => {};
}

/* -------------------------------------------------------------------------- */
/*  2. FIREBASE STORAGE                                                       */
/* -------------------------------------------------------------------------- */

export async function uploadProductImage(file) {
  if (isFirebaseConfigured && storage) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storageRef = ref(storage, `products/${Date.now()}_${safeName}`);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  }

  // Modalità Demo locale: ritorna Data URL compresso
  return await compressImageToDataUrl(file);
}

/* -------------------------------------------------------------------------- */
/*  3. CLOUD FIRESTORE (CRUD + Riordino)                                      */
/* -------------------------------------------------------------------------- */

export async function getProducts() {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, PRODUCTS_COLLECTION), orderBy('order', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: data.title || '',
        category: data.category || 'Millefiori & Mosaico',
        description: data.description || '',
        glassEra: data.glassEra || "Vetro di Murano d'epoca",
        technique: data.technique || '',
        imageUrl: data.imageUrl || '',
        order: typeof data.order === 'number' ? data.order : 0,
        createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now(),
        featured: Boolean(data.featured ?? true),
      };
    });
  }

  return readLocalProducts();
}

export function subscribeToProducts(callback) {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, PRODUCTS_COLLECTION), orderBy('order', 'asc'));
    return onSnapshot(q, (snap) => {
      const list = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: data.title || '',
          category: data.category || 'Millefiori & Mosaico',
          description: data.description || '',
          glassEra: data.glassEra || "Vetro di Murano d'epoca",
          technique: data.technique || '',
          imageUrl: data.imageUrl || '',
          order: typeof data.order === 'number' ? data.order : 0,
          createdAt: data.createdAt?.toMillis ? data.createdAt.toMillis() : Date.now(),
          featured: Boolean(data.featured ?? true),
        };
      });
      callback(list);
    });
  }

  callback(readLocalProducts());
  return () => {};
}

export async function addProduct(productInput, currentCount = 0) {
  if (isFirebaseConfigured && db) {
    const payload = {
      ...productInput,
      order: currentCount,
      featured: productInput.featured ?? true,
      createdAt: serverTimestamp(),
    };
    const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), payload);
    return {
      ...productInput,
      id: docRef.id,
      order: currentCount,
      featured: productInput.featured ?? true,
      createdAt: Date.now(),
    };
  }

  const products = readLocalProducts();
  const newProduct = {
    ...productInput,
    id: `suv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    order: products.length,
    featured: productInput.featured ?? true,
    createdAt: Date.now(),
  };
  const updated = [...products, newProduct];
  writeLocalProducts(updated);
  return newProduct;
}

export async function updateProduct(id, updates) {
  if (isFirebaseConfigured && db) {
    const docRef = doc(db, PRODUCTS_COLLECTION, id);
    await updateDoc(docRef, updates);
    return;
  }

  const products = readLocalProducts();
  const updated = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
  writeLocalProducts(updated);
}

export async function deleteProduct(id, imageUrl) {
  if (isFirebaseConfigured && db) {
    await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
    // Se la foto è stata caricata su Firebase Storage, la rimuove automaticamente
    if (storage && imageUrl && imageUrl.includes('firebasestorage.googleapis.com')) {
      try {
        await deleteObject(ref(storage, imageUrl));
      } catch (err) {
        console.warn('Immagine già rimossa o non presente su Storage:', err);
      }
    }
    return;
  }

  const products = readLocalProducts();
  const updated = products
    .filter((p) => p.id !== id)
    .map((p, idx) => ({ ...p, order: idx }));
  writeLocalProducts(updated);
}

export async function reorderProducts(orderedProducts) {
  const normalized = orderedProducts.map((p, idx) => ({ ...p, order: idx }));

  if (isFirebaseConfigured && db) {
    const batch = writeBatch(db);
    normalized.forEach((p) => {
      batch.update(doc(db, PRODUCTS_COLLECTION, p.id), { order: p.order });
    });
    await batch.commit();
    return normalized;
  }

  writeLocalProducts(normalized);
  return normalized;
}

export function resetDemoProducts() {
  if (!isFirebaseConfigured) {
    writeLocalProducts(INITIAL_PRODUCTS);
    return [...INITIAL_PRODUCTS];
  }
  return [];
}
