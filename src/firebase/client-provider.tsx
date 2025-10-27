"use client";
import { FirebaseApp, initializeApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";
import { ReactNode, createContext, useContext, useEffect, useState } from "react";
import { FirebaseProvider } from "./provider";
import { firebaseConfig } from "./config";

let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;

function getFirebaseInstances() {
  if (typeof window !== "undefined" && !firebaseApp) {
    firebaseApp = initializeApp(firebaseConfig);
    auth = getAuth(firebaseApp);
    firestore = getFirestore(firebaseApp);
  }
  return { firebaseApp, auth, firestore };
}

export const FirebaseClientProvider = ({ children }: { children: ReactNode }) => {
  const { firebaseApp, auth, firestore } = getFirebaseInstances();

  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      auth={auth}
      firestore={firestore}
    >
      {children}
    </FirebaseProvider>
  );
};
