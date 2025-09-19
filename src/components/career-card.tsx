'use client';

import * as React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import type { CareerRecommendation, RoadmapStep, UserProfile } from '@/lib/types';
import { explainCareerFit } from '@/ai/flows/explain-career-fit';
import { Loader2, Sparkles, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { cn } from '@/lib/utils';
import { updateRoadmapStep } from '@/lib/actions';
import { useAuth } from '@/context/auth-context';
import { Checkbox } from './ui/checkbox';

type CareerCardProps = {
  recommendation: CareerRecommendation;
  profile: UserProfile;
};

const FitBadge = ({ percentage }: { percentage: number }) => {
  const [displayPercentage, setDisplayPercentage] = useState(0);

  // Count-up animation
  React.useEffect(() => {
    const animation = requestAnimationFrame(() => {
        setDisplayPercentage(percentage);
    });
    return () => cancelAnimationFrame(animation);
  }, [percentage]);

  const getBadgeClass = () => {
    if (percentage >= 75) return 'bg-green-100 text-green-800 border-green-200';
    if (percentage >= 50) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  return (
    <Badge className={cn("text-base font-bold transition-all duration-1000", getBadgeClass())}>
      <span style={{ transition: 'width 1s ease-out'}}>{Math.round(displayPercentage)}% Fit</span>
    </Badge>
  );
};

const RoadmapChecklist = ({ roadmap, careerTitle }: { roadmap: RoadmapStep[], careerTitle: string }) => {
    const { user } = useAuth();
    const [steps, setSteps] = useState(roadmap);
  
    const handleStepToggle = async (stepId: string, completed: boolean) => {
      if (!user) return;
      
      const updatedSteps = steps.map(step => 
        step.id === stepId ? { ...step, completed } : step
      );
      setSteps(updatedSteps);
      
      try {
        await updateRoadmapStep(user.uid, stepId, completed);
      } catch (error) {
        console.error("Failed to update step", error);
        // Revert UI on failure
        setSteps(steps);
      }
    };

    if (!steps || steps.length === 0) {
      return <p className="text-sm text-muted-foreground">No roadmap available for {careerTitle}.</p>;
    }
  
    return (
      <div className="space-y-3">
        {steps.map(step => (
          <div key={step.id} className="flex items-start gap-3">
             <Checkbox
                id={`step-${step.id}`}
                checked={step.completed}
                onCheckedChange={(checked) => handleStepToggle(step.id, !!checked)}
                className="mt-1"
              />
            <div className="grid gap-0.5">
                <label htmlFor={`step-${step.id}`} className={cn("font-medium", step.completed && "line-through text-muted-foreground")}>{step.title}</label>
                <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    );
};


export function CareerCard({ recommendation, profile }: CareerCardProps) {
  const [explanation, setExplanation] = useState('');
  const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);
  const router = useRouter();

  const handleSimulateDay = async () => {
    if (!profile) return;
    setIsLoadingExplanation(true);
    setExplanation('');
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
      setExplanation('Could not load a simulation at this time. Please try again later.');
    } finally {
      setIsLoadingExplanation(false);
    }
  };
  
  const handleAnalyzeFit = () => {
    router.push('/skills');
  }

  return (
    <div className="w-full bg-card rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col">
        <div className="p-6 flex-grow">
            <div className="flex items-start justify-between mb-3">
                <h2 className="text-2xl font-bold text-foreground w-4/5">{recommendation.jobTitle}</h2>
                <FitBadge percentage={recommendation.fitPercentage} />
            </div>
            <p className="text-muted-foreground mb-6 text-sm h-10">{recommendation.shortDescription}</p>

            <div className="flex flex-col gap-3">
                 <Dialog onOpenChange={(open) => open && handleSimulateDay()}>
                    <DialogTrigger asChild>
                        <Button className="w-full bg-primary text-primary-foreground font-semibold py-3 h-auto text-base rounded-lg hover:bg-primary/90 transition-all">
                            Simulate this Career
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-2xl">
                            <Sparkles className="text-accent h-6 w-6"/> A Day as a {recommendation.jobTitle}
                        </DialogTitle>
                        <DialogDescription asChild>
                          <div className="pt-4 text-base text-muted-foreground min-h-[100px]">
                              {isLoadingExplanation ? (
                              <div className="flex items-center justify-center h-24">
                                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                              </div>
                              ) : (
                              explanation
                              )}
                          </div>
                        </DialogDescription>
                        </DialogHeader>
                    </DialogContent>
                </Dialog>
                <Button variant="secondary" onClick={handleAnalyzeFit} className="w-full font-semibold py-3 h-auto text-base rounded-lg transition-colors">
                    Analyze Fit
                </Button>
            </div>
        </div>

        <Accordion type="single" collapsible className="w-full border-t px-6">
            <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="font-semibold text-primary hover:no-underline py-4">
                    View Details
                </AccordionTrigger>
                <AccordionContent className="space-y-6 pb-6">
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><CheckCircle className="h-4 w-4"/>Key Skills</h4>
                        <div className="flex flex-wrap gap-2">
                            {(recommendation.skills ?? []).map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><TrendingUp className="h-4 w-4"/>Career Growth</h4>
                         <p className="text-sm text-muted-foreground">High demand with an estimated 15% growth in the next 5 years.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2"><ArrowRight className="h-4 w-4"/>Sample Roadmap</h4>
                        <RoadmapChecklist roadmap={recommendation.sampleRoadmap ?? []} careerTitle={recommendation.jobTitle}/>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </div>
  );
}
