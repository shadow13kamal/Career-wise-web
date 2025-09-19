'use client';

import { createContext, useContext } from 'react';
import type { User } from 'firebase/auth';
import type { UserProfile } from '@/lib/types';

type AuthContextType = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
});

export const useAuth = () => {
  return useContext(AuthContext);
};
