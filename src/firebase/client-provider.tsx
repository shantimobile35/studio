"use client";

import { FirebaseApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { ReactNode, Suspense } from "react";

import { AuthProvider } from "@/firebase/auth/auth-provider";
import { FirestoreProvider } from "@/firebase/firestore/firestore-provider";
import { useFirebaseApp, FirebaseAppProvider } from "@/firebase/use-firebase-app";
import { initializeFirebase } from ".";

let app: FirebaseApp;

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  if (!app) {
    app = initializeFirebase();
  }
  return (
    <Suspense>
      <FirebaseAppProvider value={app}>
        <AuthProvider value={getAuth(app)}>
          <FirestoreProvider value={getFirestore(app)}>
            {children}
          </FirestoreProvider>
        </AuthProvider>
      </FirebaseAppProvider>
    </Suspense>
  );
}
