'use client';

import { useState, useEffect, ReactNode, useCallback } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { AuthContext } from '@/context/auth-context';
import type { UserProfile } from '@/lib/types';
import { getUserProfile } from '@/lib/actions';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const handleUser = useCallback(async (user: User | null) => {
    setLoading(true);
    if (user) {
      setUser(user);
      const userProfile = await getUserProfile(user.uid);
      setProfile(userProfile);
    } else {
      setUser(null);
      setProfile(null);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, handleUser);
    return () => unsubscribe();
  }, [handleUser]);

  const value = { user, profile, loading, setProfile };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
