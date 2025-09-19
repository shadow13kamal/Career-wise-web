'use client';

import { useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { AuthContext } from '@/context/auth-context';
import type { UserProfile } from '@/lib/types';
import { getUserProfile } from '@/lib/actions';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      setUser(user);
      setProfile(null); // Reset profile on auth change
      if (user) {
        // The profile will be loaded by the page components that need it.
        // This avoids client-side Firestore calls on initial load.
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = { user, profile, loading, setProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
