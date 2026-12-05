'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, testConnection } from '@/lib/firebase';
import ErrorBoundary from './ErrorBoundary';

interface FirebaseContextValue {
  authReady: boolean;
  user: User | null;
}

const FirebaseContext = createContext<FirebaseContextValue>({
  authReady: false,
  user: null,
});

export function useFirebaseAuth() {
  return useContext(FirebaseContext);
}

export default function FirebaseProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    void testConnection();

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  return (
    <ErrorBoundary>
      <FirebaseContext.Provider value={{ authReady, user }}>
        {children}
      </FirebaseContext.Provider>
    </ErrorBoundary>
  );
}
