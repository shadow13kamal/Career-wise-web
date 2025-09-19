
'use client';

import { useEffect, useState, useTransition, Suspense } from 'react';
import { useAuth } from '@/context/auth-context';
import { getCareer, getRoadmapForCareer, updateRoadmapForCareer } from '@/lib/actions';
import type { RoadmapStep, Career, UserRoadmap, RoadmapMilestone } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { ExternalLink, AlertCircle, Loader2, Clock, BarChart, BadgeDollarSign, ChevronDown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useSearchParams, useParams, useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';
import { Quiz } from '@/components/quiz';

function RoadmapContent() {
  const { user, loading: authLoading } = useAuth();
  const [career, setCareer] = useState<Career | null>(null);
  const [userRoadmap, setUserRoadmap] = useState<UserRoadmap | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const params = useParams();
  const insight = searchParams.get('insight');
  const router = useRouter();

  const careerId = params.careerId as string;

  useEffect(() => {
    async function fetchRoadmapData() {
      if (user?.uid && careerId) {
        setLoading(true);
        try {
          const careerData = await getCareer(careerId as string);
          setCareer(careerData);

          const userRoadmapData = await getRoadmapForCareer(user.uid, careerId as string);
          setUserRoadmap(userRoadmapData);

        } catch (error) {
            toast({ title: "Error", description: "Failed to load roadmap details.", variant: "destructive" });
        } finally {
          setLoading(false);
        }
      }
    }

    if (!authLoading) {
      if (user) {
        fetchRoadmapData();
      } else {
        setLoading(false);
        router.push('/login');
      }
    }
  }, [user, authLoading, toast, careerId, router]);

  const handleStepToggle = (stepId: string, completed: boolean) => {
    if (!user || !career) return;
    
    // Optimistic update
    const newSteps = { ...userRoadmap?.steps, [stepId]: { completed, completedAt: completed ? Date.now() : null } };
    setUserRoadmap(prev => ({ steps: newSteps, updatedAt: Date.now() }));

    startTransition(async () => {
      try {
        await updateRoadmapForCareer(user.uid, career.id, stepId, completed);
      } catch (error) {
        toast({ title: "Error", description: "Failed to update step.", variant: "destructive" });
        // Revert optimistic update
        setUserRoadmap(prev => {
            const revertedSteps = { ...prev?.steps };
            if (revertedSteps[stepId]) {
                revertedSteps[stepId].completed = !completed;
                revertedSteps[stepId].completedAt = null;
            }
            return { steps: revertedSteps, updatedAt: prev?.updatedAt || Date.now() };
        });
      }
    });
  };

  const allMilestones = career?.sampleRoadmap ?? [];
  const allSteps = allMilestones.flatMap(m => m.steps);
  const completedStepsCount = allSteps.filter(step => userRoadmap?.steps[step.id]?.completed).length;
  const progressPercentage = allSteps.length > 0 ? (completedStepsCount / allSteps.length) * 100 : 0;
  
  const insightMessage = insight && career?.simulation?.scoringRules ? career?.simulation.scoringRules[insight] : null;

  return (
    <div className="container mx-auto p-4 md:p-8">
      {loading && !career ? (
        <>
            <Skeleton className="h-10 w-3/4 mb-2" />
            <Skeleton className="h-6 w-1/2 mb-8" />
            <Skeleton className="h-60 w-full" />
        </>
      ) : career ? (
        <>
        <h1 className="text-3xl font-bold text-foreground mb-2">Your Launch Plan: {career.title}</h1>
        <p className="text-lg text-muted-foreground mb-8">
            Follow this plan to build the skills and experience needed for your target career.
        </p>

        {insightMessage && (
            <Alert className="mb-8 bg-primary/10 border-primary/20">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle className="font-semibold">From Your Simulation</AlertTitle>
                <AlertDescription>{insightMessage}</AlertDescription>
            </Alert>
        )}

        <Card className="mb-8">
            <CardHeader>
              <CardTitle>Roadmap Progress</CardTitle>
              <div className="flex items-center gap-4 pt-2">
                  <Progress value={progressPercentage} className="w-full" />
                  <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  {completedStepsCount} / {allSteps.length}
                  </span>
              </div>
            </CardHeader>
        </Card>

        {loading ? (
          <div className="space-y-4">
              <Skeleton className="h-40 w-full" />
              <Skeleton className="h-40 w-full" />
          </div>
        ) : (
          <div className="space-y-6">
              {allMilestones.map((milestone, index) => (
                  <MilestoneCard 
                    key={milestone.id}
                    milestone={milestone}
                    userRoadmap={userRoadmap}
                    handleStepToggle={handleStepToggle}
                    isPending={isPending}
                    defaultOpen={index === 0}
                  />
              ))}
          </div>
        )}

        {progressPercentage === 100 && (
          <Quiz careerTitle={career.title} />
        )}
        </>
      ) : (
        <div className="text-center">
            <h1 className="text-2xl font-bold">Roadmap not found</h1>
            <p className="text-muted-foreground">We couldn't find a roadmap for this career path.</p>
        </div>
      )}
    </div>
  );
}

function MilestoneCard({ milestone, userRoadmap, handleStepToggle, isPending, defaultOpen = false }: {
  milestone: RoadmapMilestone;
  userRoadmap: UserRoadmap | null;
  handleStepToggle: (stepId: string, completed: boolean) => void;
  isPending: boolean;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const completedSteps = milestone.steps.filter(step => userRoadmap?.steps[step.id]?.completed).length;
  const totalSteps = milestone.steps.length;
  const milestoneProgress = totalSteps > 0 ? (completedSteps / totalSteps) * 100 : 0;

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <Card>
        <CollapsibleTrigger asChild>
            <div className="flex items-center justify-between p-4 cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    {milestoneProgress === 100 ? '🎉' : `${Math.round(milestoneProgress)}%`}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{milestone.title}</h3>
                  <p className="text-sm text-muted-foreground">{completedSteps} of {totalSteps} steps completed</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <ChevronDown className={cn("h-5 w-5 transition-transform", isOpen && "rotate-180")} />
              </Button>
            </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
            <ul className="divide-y border-t">
              {milestone.steps.map(step => {
                  const isCompleted = userRoadmap?.steps[step.id]?.completed ?? false;
                  return (
                      <li key={step.id} className={cn("p-4", isCompleted && "bg-primary/5")}>
                      <div className="flex items-start gap-4">
                          <Checkbox
                            id={`step-${step.id}`}
                            checked={isCompleted}
                            onCheckedChange={(checked) => handleStepToggle(step.id, !!checked)}
                            className="mt-1"
                            disabled={isPending}
                          />
                          <div className="grid gap-1.5 flex-1">
                          <label
                              htmlFor={`step-${step.id}`}
                              className={cn("text-base font-semibold leading-none cursor-pointer", isCompleted && "line-through text-muted-foreground")}
                          >
                              {step.title}
                          </label>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                          <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-2 text-xs text-muted-foreground">
                            {step.estimatedTime && <span className="flex items-center gap-1"><Clock className="h-3 w-3"/>{step.estimatedTime}</span>}
                            {step.difficulty && <span className="flex items-center gap-1"><BarChart className="h-3 w-3"/>{step.difficulty}</span>}
                            {(step.skillTags || []).map(tag => <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>)}
                          </div>
                          </div>
                          {step.link && (
                          <a href={step.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                              <ExternalLink className="h-5 w-5" />
                          </a>
                          )}
                      </div>
                      </li>
                  )
              })}
            </ul>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}

export default function RoadmapPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <RoadmapContent />
        </Suspense>
    )
}
