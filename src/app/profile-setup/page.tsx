'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ProfileForm } from '@/components/profile-form';
import { Loader2 } from 'lucide-react';

export default function ProfileSetupPage() {
  const { user, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        // Not logged in, handled by AuthProvider, but as a fallback:
        router.replace('/');
      } else if (user && profile) {
        // Already has a profile, go to dashboard
        router.replace('/dashboard');
      }
    }
  }, [loading, user, profile, router]);

  if (loading || !user || (user && profile)) {
    // Show loader while checking auth, redirecting, or if user should not be here
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">Please wait...</p>
      </div>
    );
  }

  // User is logged in and has no profile, show the setup form
  return <ProfileForm />;
}
