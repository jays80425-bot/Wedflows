import { initializeApp, getApps } from 'firebase/app';
import { getAuth, initializeAuth, indexedDBLocalPersistence } from 'firebase/auth';
import { Capacitor } from '@capacitor/core';
import { getFirestore } from 'firebase/firestore';

// Firebase Web configuration. These values identify the project; access is
// protected by Firebase Authentication and Firestore Security Rules.
const config = {
  apiKey: 'AIzaSyBqzFmRlUUk8ZLARHiFMntqrXZsxdcmEmA',
  authDomain: 'wedflows.firebaseapp.com',
  projectId: 'wedflows',
  storageBucket: 'wedflows.firebasestorage.app',
  messagingSenderId: '556648489258',
  appId: '1:556648489258:web:9f7efee5bfdf7a01ac7e53',
  measurementId: 'G-BRR3B5K81Q',
};

export const firebaseConfigured = Boolean(config.apiKey && config.projectId && config.appId);
export const firebaseApp = firebaseConfigured ? (getApps()[0] ?? initializeApp(config)) : null;
export const auth = firebaseApp
  ? (Capacitor.isNativePlatform()
      ? initializeAuth(firebaseApp, { persistence: indexedDBLocalPersistence })
      : getAuth(firebaseApp))
  : null;
export const db = firebaseApp ? getFirestore(firebaseApp) : null;
