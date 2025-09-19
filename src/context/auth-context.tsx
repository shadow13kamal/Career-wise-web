'use client';

import { createContext, useContext, Dispatch, SetStateAction } from 'react';
import type { User } from 'firebase/auth';
import type { UserProfile } from '@/lib/types';

type AuthContextType = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  setProfile: Dispatch<SetStateAction<UserProfile | null>>;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  setProfile: () => {},
});

export const useAuth = () => {
  return useContext(AuthContext);
};
