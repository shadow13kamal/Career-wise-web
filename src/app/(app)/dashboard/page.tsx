'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { getCareerRecommendations } from '@/lib/actions';
import type { CareerRecommendation, UserProfile } from '@/lib/types';
import { CareerCard } from '@/components/career-card';
import { Skeleton } from '@/components/ui/skeleton';
import { refineCareerRecommendations } from '@/ai/flows/refine-career-recommendations';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefining, setIsRefining] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (user?.uid) {
      setLoading(true);
      getCareerRecommendations(user.uid)
        .then((recs) => {
          if (recs) {
            setRecommendations(recs);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [user]);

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
    <div className="container mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-foreground">Your Career Dashboard</h1>
        <Button onClick={() => handleRefine(recommendations[0]?.jobTitle || '')} disabled={isRefining || loading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${isRefining ? 'animate-spin' : ''}`} />
          Refine
        </Button>
      </div>

      <p className="text-lg text-muted-foreground mb-8">
        Based on your profile, here are a few paths that might interest you.
      </p>

      {loading ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-64 rounded-lg" />
          <Skeleton className="h-64 rounded-lg" />
          <Skeleton className="h-64 rounded-lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((rec, index) => (
            <CareerCard
              key={index}
              recommendation={rec}
              profile={profile as UserProfile}
              onRefineClick={handleRefine}
            />
          ))}
        </div>
      )}
    </div>
  );
}
