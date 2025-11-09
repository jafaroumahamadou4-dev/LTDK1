import { getApps, getApp, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { app as firebaseApp } from './config';

export function initializeFirebase() {
  const app = firebaseApp;
  const auth = getAuth(app);
  const db = getFirestore(app);

  return { app, auth, db };
}

export * from './provider';
export * from './client-provider';
export * from './auth/use-user';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
