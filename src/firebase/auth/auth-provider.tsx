'use client';

import { Auth } from 'firebase/auth';
import { createContext, useContext }from 'react';

const AuthContext = createContext<Auth | undefined>(undefined);

export const AuthProvider = AuthContext.Provider;

export function useAuthContext() {
  const auth = useContext(AuthContext);
  if (auth === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return auth;
}
