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
  
  if (!user) {
    return <Welcome />;
  }

  // Fallback loader for other cases, like waiting for profile setup to complete redirect.
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <Loader2 className="h-12 w-12 animate-spin text-primary" />
      <p className="mt-4 text-lg text-muted-foreground font-semibold">
        Redirecting...
      </p>
    </div>
  );
}
