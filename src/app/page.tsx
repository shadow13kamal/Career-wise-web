'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ProfileForm } from '@/components/profile-form';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && profile) {
      router.replace('/dashboard');
    }
  }, [loading, profile, router]);

  if (loading || (!loading && profile)) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground font-semibold">
          Loading Your Career Compass...
        </p>
      </div>
    );
  }
  
  return <ProfileForm />;
}
