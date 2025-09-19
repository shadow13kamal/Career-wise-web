'use client';

import { useState, useEffect, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/hooks/use-toast';
import { getCareer, saveSimulationResult } from '@/lib/actions';
import type { Career, SimulationSlide } from '@/lib/types';
import { cn } from '@/lib/utils';


type SimulateModalProps = {
  isOpen: boolean;
  onClose: () => void;
  careerId: string;
  careerTitle: string;
};

export function SimulateModal({ isOpen, onClose, careerId, careerTitle }: SimulateModalProps) {
  const [careerData, setCareerData] = useState<Career | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [userChoices, setUserChoices] = useState<Record<string, string>>({});
  const [isSaving, startSavingTransition] = useTransition();

  const { user } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      const fetchCareerData = async () => {
        setIsLoading(true);
        try {
          const data = await getCareer(careerId);
          setCareerData(data);
        } catch (error) {
          console.error("Failed to load simulation data", error);
          toast({ title: "Error", description: "Could not load simulation scenario.", variant: "destructive" });
          onClose();
        } finally {
          setIsLoading(false);
        }
      };
      fetchCareerData();
    } else {
        // Reset state on close
        setCurrentSlide(0);
        setUserChoices({});
    }
  }, [isOpen, careerId, onClose, toast]);

  const slides = careerData?.simulation?.slides ?? [];
  const progress = slides.length > 0 ? ((currentSlide + 1) / slides.length) * 100 : 0;

  const handleOptionSelect = (slideId: string, optionId: string) => {
    setUserChoices(prev => ({ ...prev, [slideId]: optionId }));
  };

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handleFinish = async () => {
    if (!user || !careerData) return;

    startSavingTransition(async () => {
        try {
            // 1. Calculate score
            const score: Record<string, number> = {};
            const choices = Object.entries(userChoices).map(([slideId, optionId]) => {
                const slide = slides.find(s => s.id === slideId);
                const option = slide?.options.find(o => o.id === optionId);
                if (option?.weights) {
                    for (const [key, value] of Object.entries(option.weights)) {
                        score[key] = (score[key] || 0) + value;
                    }
                }
                return { slideId, optionId };
            });

            // 2. Determine insight
            const dominantTrait = Object.keys(score).reduce((a, b) => score[a] > score[b] ? a : b, '');
            const insight = careerData.simulation.scoringRules[dominantTrait] || "You showed a balanced approach.";
            
            // 3. Save to Firestore
            await saveSimulationResult(user.uid, {
                careerId: careerData.id,
                choices,
                score,
                insight,
            });

            // 4. Navigate to roadmap with success message
            toast({
                title: "Simulation Saved!",
                description: "Here's a recommended roadmap based on your results.",
                className: 'bg-green-100 text-green-800 border-green-200'
            });
            router.push(`/roadmap/${careerId}?insight=${dominantTrait}`);

        } catch (error) {
            console.error("Failed to save simulation", error);
            toast({
                title: "Save Failed",
                description: "We couldn't save your results, but you can still view the roadmap.",
                variant: "destructive",
            });
            router.push(`/roadmap/${careerId}`); // Navigate even on failure
        } finally {
            onClose();
        }
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0">
         <DialogHeader className="p-6 pb-2">
            <DialogTitle>Simulate: {careerTitle}</DialogTitle>
            <DialogDescription>
                Step into the shoes of a {careerTitle} and see how you handle real-world scenarios.
            </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex h-96 items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="px-6 pb-2">
              <div className="flex items-center gap-4 pt-2">
                 <Progress value={progress} />
                 <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">{currentSlide + 1} / {slides.length}</span>
              </div>
            </div>
            <div className="p-6 min-h-[250px] flex flex-col justify-center">
              <p className="text-base text-foreground leading-relaxed">{slides[currentSlide]?.text}</p>
              <div className="mt-6 space-y-3">
                {slides[currentSlide]?.options.map(option => {
                  const isSelected = userChoices[slides[currentSlide].id] === option.id;
                  return (
                    <Button
                      key={option.id}
                      variant={isSelected ? "default" : "outline"}
                      onClick={() => handleOptionSelect(slides[currentSlide].id, option.id)}
                      className={cn("w-full justify-start text-left h-auto py-3", isSelected && "font-bold")}
                    >
                      {isSelected && <Check className="mr-2 h-4 w-4" />}
                      {option.text}
                    </Button>
                  )
                })}
              </div>
            </div>
            <div className="flex items-center justify-between bg-muted p-4 rounded-b-lg">
              <Button variant="ghost" onClick={handleBack} disabled={currentSlide === 0 || isSaving}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              {currentSlide < slides.length - 1 ? (
                 <Button onClick={handleNext} disabled={!userChoices[slides[currentSlide]?.id]}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleFinish} disabled={isSaving || !userChoices[slides[currentSlide]?.id]}>
                  {isSaving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Finish & Get Insight
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
