'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import type { CareerRecommendation, UserProfile } from '@/lib/types';
import { explainCareerFit } from '@/ai/flows/explain-career-fit';
import { Loader2, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

type CareerCardProps = {
  recommendation: CareerRecommendation;
  profile: UserProfile;
  onRefineClick: (careerTitle: string) => void;
};

export function CareerCard({ recommendation, profile, onRefineClick }: CareerCardProps) {
  const [explanation, setExplanation] = useState('');
  const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);
  const router = useRouter();

  const handleSimulateDay = async () => {
    if (!profile) return;
    setIsLoadingExplanation(true);
    try {
      const result = await explainCareerFit({
        career: recommendation.jobTitle,
        favoriteSubject: profile.favoriteSubject,
        hobbies: profile.hobbies,
        workStyle: profile.workStyle,
        skills: profile.skills.join(', '),
      });
      setExplanation(result.explanation);
    } catch (error) {
      console.error('Failed to get explanation', error);
      setExplanation('Could not load explanation at this time.');
    } finally {
      setIsLoadingExplanation(false);
    }
  };
  
  const handleAnalyzeFit = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push('/skills');
  }

  return (
    <Card className="flex flex-col justify-between transition-all hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="flex items-start justify-between">
          <span className="font-bold text-lg">{recommendation.jobTitle}</span>
          <span className="text-sm font-bold text-green-600">{recommendation.fitPercentage}%</span>
        </CardTitle>
      </CardHeader>
      <CardContent className='flex-grow'>
        <CardDescription>{recommendation.shortDescription}</CardDescription>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 items-stretch">
        <Dialog onOpenChange={(open) => open && handleSimulateDay()}>
          <DialogTrigger asChild>
            <Button variant="default" className="bg-gradient-to-r from-blue-500 to-green-500 text-white" onClick={(e) => e.stopPropagation()}>Simulate this Career</Button>
          </DialogTrigger>
          <DialogContent onClick={(e) => e.stopPropagation()}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Sparkles className="text-primary h-5 w-5"/> A Day as a {recommendation.jobTitle}
              </DialogTitle>
              <DialogDescription className="pt-4">
                {isLoadingExplanation ? (
                  <div className="flex items-center justify-center h-24">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : (
                  explanation
                )}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
        <Button variant="secondary" onClick={handleAnalyzeFit}>Analyze Fit</Button>
      </CardFooter>
    </Card>
  );
}
