'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import type { CareerRecommendation, UserProfile } from '@/lib/types';
import { explainCareerFit } from '@/ai/flows/explain-career-fit';
import { Loader2, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ProgressCircle } from './ui/progress-circle';

type CareerCardProps = {
  recommendation: CareerRecommendation;
  profile: UserProfile;
  onRefineClick: (careerTitle: string) => void;
};

export function CareerCard({ recommendation, profile }: CareerCardProps) {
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
  
  const handleAnalyzeFit = () => {
    router.push('/skills');
  }

  return (
    <div className="w-[320px] bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="p-6">
            <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800 w-2/3">{recommendation.jobTitle}</h2>
                <ProgressCircle value={recommendation.fitPercentage} />
            </div>
            <p className="text-gray-600 mb-6 text-sm h-10">{recommendation.shortDescription}</p>
            <div className="flex flex-col gap-3">
                 <Dialog onOpenChange={(open) => open && handleSimulateDay()}>
                    <DialogTrigger asChild>
                        <Button className="w-full bg-gradient-blue-green text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-shadow h-auto">
                            Simulate this Career
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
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
                <Button variant="secondary" onClick={handleAnalyzeFit} className="w-full bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors h-auto">
                    Analyze Fit
                </Button>
            </div>
        </div>
    </div>
  );
}
