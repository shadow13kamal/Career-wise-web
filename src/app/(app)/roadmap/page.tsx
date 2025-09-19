'use client';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Loader2 } from 'lucide-react';

// This page now acts as a redirector to a default or first-available career roadmap.
export default function RoadmapRedirectPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (user) {
        // In a real app, you might fetch the user's primary career goal
        // and redirect to that specific roadmap. For now, we'll use a default.
        router.replace('/roadmap/data-analyst');
      } else {
        router.replace('/login');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin" />
      <p className="ml-4 text-muted-foreground">Loading your roadmap...</p>
    </div>
  );
}
