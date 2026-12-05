'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from '@/lib/firebase';
import ErrorBoundary from './ErrorBoundary';

interface FirebaseContextValue {
  authReady: boolean;
  user: User | null;
  firebaseConfigured: boolean;
}

const FirebaseContext = createContext<FirebaseContextValue>({
  authReady: false,
  user: null,
  firebaseConfigured: false,
});

export function useFirebaseAuth() {
  return useContext(FirebaseContext);
}

export default function FirebaseProvider({ children }: { children: ReactNode }) {
  const configured = isFirebaseClientConfigured();
  const [authReady, setAuthReady] = useState(!configured);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const auth = getFirebaseClientAuth();
    if (!auth) {
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  return (
    <ErrorBoundary>
      <FirebaseContext.Provider
        value={{ authReady, user, firebaseConfigured: configured }}
      >
        {children}
      </FirebaseContext.Provider>
    </ErrorBoundary>
  );
}
