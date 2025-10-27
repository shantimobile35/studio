'use client';
import { Auth, getAuth } from 'firebase/auth';

import { useFirebaseApp } from '@/firebase/use-firebase-app';

let auth: Auth;
export function useAuth() {
  const app = useFirebaseApp();
  if (!auth) {
    auth = getAuth(app);
  }
  return auth;
}
