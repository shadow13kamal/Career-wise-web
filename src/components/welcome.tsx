'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Compass } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';

export default function Welcome() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) {
        router.push('/dashboard');
    }
  }, [user, loading, router])

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 text-center">
      <div className="mb-8 flex items-center justify-center">
        <Compass className="h-16 w-16 text-primary" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
        CareerWise Navigator
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
        Navigate Your Future. Explore careers, analyze skill gaps, and follow personalized learning roadmaps to land your dream job.
      </p>
      <div className="mt-10">
        <Button size="lg" onClick={() => router.push('/dashboard')}>
          Get Started
        </Button>
      </div>
    </div>
  );
}
