'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import Welcome from '@/components/welcome';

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
      // If no user, the welcome page will be shown.
    }
  }, [loading, user, profile, router]);

  // Show a loader while we determine the user's auth state and profile status.
  if (loading || user) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground font-semibold">
          Loading Your Career Compass...
        </p>
      </div>
    );
  }
  
  // If not loading and no user, show the public landing page.
  return <Welcome />;
}
