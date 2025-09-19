'use client';

import * as React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import type { CareerRecommendation, RoadmapStep, UserProfile } from '@/lib/types';
import { Loader2, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { Checkbox } from './ui/checkbox';
import { SimulateModal } from './simulate-modal';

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
      
      // This is a simplified update. In a real app, you would call an action to update the specific career roadmap.
      console.log(`Toggled step ${stepId} for career ${careerTitle} to ${completed}`);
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
  const [isSimulateModalOpen, setIsSimulateModalOpen] = useState(false);
  const router = useRouter();

  const handleAnalyzeFit = () => {
    router.push('/skills');
  }

  // A simple way to get a careerId from the title
  const careerId = recommendation.jobTitle.toLowerCase().replace(/\s+/g, '-');

  return (
    <>
        <div className="w-full bg-card rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 flex flex-col">
            <div className="p-6 flex-grow">
                <div className="flex items-start justify-between mb-3">
                    <h2 className="text-2xl font-bold text-foreground w-4/5">{recommendation.jobTitle}</h2>
                    <FitBadge percentage={recommendation.fitPercentage} />
                </div>
                <p className="text-muted-foreground mb-6 text-sm h-10">{recommendation.shortDescription}</p>

                <div className="flex flex-col gap-3">
                    <Button 
                        className="w-full bg-primary text-primary-foreground font-semibold py-3 h-auto text-base rounded-lg hover:bg-primary/90 transition-all"
                        onClick={() => setIsSimulateModalOpen(true)}
                    >
                        Simulate this Career
                    </Button>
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
        <SimulateModal
            isOpen={isSimulateModalOpen}
            onClose={() => setIsSimulateModalOpen(false)}
            careerId={careerId}
            careerTitle={recommendation.jobTitle}
        />
    </>
  );
}
