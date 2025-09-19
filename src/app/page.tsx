'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ProfileForm } from '@/components/profile-form';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user && profile) {
        router.replace('/dashboard');
      } else if (user && !profile) {
        router.replace('/profile-setup');
      }
    }
  }, [loading, user, profile, router]);

  if (loading || (user && profile)) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground font-semibold">
          Loading Your Career Compass...
        </p>
      </div>
    );
  }
  
  // If user is not logged in, show the initial welcome/landing
  if (!user) {
    return <ProfileForm />;
  }

  // If user is logged in but has no profile, redirect to setup
  // This case is handled by useEffect, but as a fallback can show a loader
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="mt-4 text-lg text-muted-foreground font-semibold">
        Redirecting...
      </p>
    </div>
  );
}
