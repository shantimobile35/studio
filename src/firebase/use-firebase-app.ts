'use client';

import { FirebaseApp } from 'firebase/app';
import { createContext, useContext } from 'react';

const FirebaseAppContext = createContext<FirebaseApp | undefined>(undefined);

export const FirebaseAppProvider = FirebaseAppContext.Provider;

export function useFirebaseApp() {
  const app = useContext(FirebaseAppContext);
  if (!app) {
    throw new Error('useFirebaseApp must be used within a FirebaseAppProvider');
  }
  return app;
}
