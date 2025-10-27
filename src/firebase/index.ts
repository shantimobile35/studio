import { initializeApp } from 'firebase/app';

import { firebaseConfig } from '@/firebase/config';

export function initializeFirebase() {
  return initializeApp(firebaseConfig);
}
