'use client';

import { useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, signInAnonymously, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { AuthContext } from '@/context/auth-context';
import type { UserProfile } from '@/lib/types';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      if (user) {
        setUser(user);
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          setProfile(userDoc.data().profile as UserProfile);
        } else {
          setProfile(null);
        }
      } else {
        setUser(null);
        setProfile(null);
        try {
          // Temporarily removed to prevent app crash if Anonymous Auth is not enabled.
          // You will need to enable Anonymous Auth in Firebase Console for the app to work correctly.
          // await signInAnonymously(auth);
        } catch (error: any) {
          if (error.code === 'auth/configuration-not-found') {
            console.error(
              'Firebase Anonymous Authentication is not enabled. Please enable it in your Firebase project settings.'
            );
          }
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = { user, profile, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
