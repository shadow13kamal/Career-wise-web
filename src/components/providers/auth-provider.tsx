'use client';

import { useState, useEffect, ReactNode, useCallback } from 'react';
import { onAuthStateChanged, User, signInAnonymously } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { AuthContext } from '@/context/auth-context';
import type { UserProfile } from '@/lib/types';
import { getUserProfile } from '@/lib/actions';
import { usePathname, useRouter } from 'next/navigation';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const handleUser = useCallback(async (user: User | null) => {
    setLoading(true);
    if (user) {
      setUser(user);
      const userProfile = await getUserProfile(user.uid);
      setProfile(userProfile);
    } else {
      // If no user, sign in anonymously, unless on login/signup page
      if (pathname !== '/login') {
        try {
          const userCredential = await signInAnonymously(auth);
          setUser(userCredential.user);
        } catch (error: any) {
            // This error (auth/admin-restricted-operation) happens when anon sign-in is not enabled in Firebase console.
            // We'll log it and continue without a user, allowing public pages to render.
            if (error.code !== 'auth/admin-restricted-operation') {
                 console.error("Anonymous sign-in failed", error);
            }
            setUser(null);
        }
      } else {
        setUser(null);
      }
    }
    setLoading(false);
  }, [pathname]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, handleUser);
    return () => unsubscribe();
  }, [handleUser]);

  const value = { user, profile, loading, setProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
