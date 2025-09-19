'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { getCareerRecommendations, getUserProfile } from '@/lib/actions';
import type { CareerRecommendation, UserProfile } from '@/lib/types';
import { CareerCard } from '@/components/career-card';
import { Skeleton } from '@/components/ui/skeleton';
import { refineCareerRecommendations } from '@/ai/flows/refine-career-recommendations';
import { useToast } from '@/hooks/use-toast';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export default function DashboardPage() {
  const { user, profile, setProfile } = useAuth();
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefining, setIsRefining] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchData() {
        if (user?.uid) {
            setLoading(true);
            try {
                const [userProfile, recs] = await Promise.all([
                    getUserProfile(user.uid),
                    getCareerRecommendations(user.uid)
                ]);
                
                if (userProfile) {
                    setProfile(userProfile);
                }

                if (recs) {
                    setRecommendations(recs);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
                toast({ title: "Error", description: "Could not load your dashboard.", variant: "destructive" });
            } finally {
                setLoading(false);
            }
        }
    }
    fetchData();
  }, [user, setProfile, toast]);

  const handleRefine = async (clickedCareer: string) => {
    if (!profile || isRefining) return;
    setIsRefining(true);
    toast({ title: 'Refining recommendations...', description: 'Our AI is finding even better matches for you.' });
    try {
      const result = await refineCareerRecommendations({
        userProfile: JSON.stringify(profile),
        previousRecommendations: JSON.stringify(recommendations),
        clickedCareer: clickedCareer,
      });
      // The AI flow returns a string, so we need to parse it.
      const newRecs = JSON.parse(result.refinedRecommendations);
      setRecommendations(newRecs);
    } catch (error) {
      console.error('Failed to refine recommendations', error);
      toast({
        title: 'Refinement Error',
        description: 'Could not refine recommendations at this time.',
        variant: 'destructive',
      });
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div className="container mx-auto flex-grow px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Your Personalized Career Dashboard</h1>
        <p className="text-lg text-gray-500 mt-4">
          Based on your latest assessment, here are your top career matches.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center gap-8">
          <Skeleton className="h-[280px] w-[320px] rounded-2xl" />
          <Skeleton className="h-[280px] w-[320px] rounded-2xl" />
          <Skeleton className="h-[280px] w-[320px] rounded-2xl" />
        </div>
      ) : (
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {recommendations.map((rec, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                 <div className="p-1">
                    <CareerCard
                        recommendation={rec}
                        profile={profile as UserProfile}
                        onRefineClick={handleRefine}
                    />
                 </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      )}
    </div>
  );
}
