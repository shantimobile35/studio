'use client';

import { Firestore } from 'firebase/firestore';
import { createContext, useContext } from 'react';

const FirestoreContext = createContext<Firestore | undefined>(undefined);

export const FirestoreProvider = FirestoreContext.Provider;

export function useFirestore() {
  const firestore = useContext(FirestoreContext);
  if (firestore === undefined) {
    throw new Error('useFirestore must be used within a FirestoreProvider');
  }
  return firestore;
}
