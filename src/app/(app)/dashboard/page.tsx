'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { getCareerRecommendations, getUserProfile } from '@/lib/actions';
import type { CareerRecommendation, UserProfile } from '@/lib/types';
import { CareerCard } from '@/components/career-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user, profile, setProfile, loading: authLoading } = useAuth();
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      if (user?.uid) {
        setLoading(true);
        try {
          let userProfile = profile;
          if (!userProfile) {
            userProfile = await getUserProfile(user.uid);
            if (userProfile) {
              setProfile(userProfile);
            }
          }
          if (userProfile) {
            const recs = await getCareerRecommendations(user.uid);
            if (recs) {
              setRecommendations(recs);
            }
          } else {
            // If user is authenticated but has no profile, redirect to setup
            router.push('/profile-setup');
          }
        } catch (error) {
          console.error("Failed to fetch dashboard data", error);
          toast({ title: "Error", description: "Could not load your dashboard.", variant: "destructive" });
        } finally {
          setLoading(false);
        }
      }
    }
    if (!authLoading && user) {
        fetchData();
    } else if (!authLoading && !user) {
        // If not loading and no user, the auth provider will handle the redirect.
        // It's better to let the central auth logic handle this.
        setLoading(false);
    }
  }, [user, profile, authLoading, setProfile, toast, router]);

  return (
    <div className="container mx-auto flex-grow px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground">Your Personalized Career Dashboard</h1>
        <p className="text-lg text-muted-foreground mt-4">
          Based on your assessment, here are your top career matches. Explore, simulate, and analyze to find your path.
        </p>
        <Button onClick={() => router.push('/profile')} className="mt-6">Update Profile</Button>
      </div>

      {loading || authLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Skeleton className="h-[380px] w-full rounded-2xl" />
          <Skeleton className="h-[380px] w-full rounded-2xl" />
          <Skeleton className="h-[380px] w-full rounded-2xl" />
        </div>
      ) : recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendations.map((rec, index) => (
                <CareerCard
                    key={index}
                    recommendation={rec}
                    profile={profile as UserProfile}
                />
            ))}
        </div>
      ) : (
         <div className="text-center py-16 border-2 border-dashed rounded-2xl">
            <h2 className="text-2xl font-semibold text-foreground">No Recommendations Yet</h2>
            <p className="text-muted-foreground mt-2">Complete your profile to get personalized career recommendations.</p>
            <Button onClick={() => router.push('/profile-setup')} className="mt-6">
              Create My Profile
            </Button>
        </div>
      )}
    </div>
  );
}
