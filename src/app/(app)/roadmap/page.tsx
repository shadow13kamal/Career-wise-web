'use client';

import { useEffect, useState, useTransition } from 'react';
import { useAuth } from '@/context/auth-context';
import { getRoadmap, updateRoadmapStep } from '@/lib/actions';
import type { RoadmapStep } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function RoadmapPage() {
  const { user, loading: authLoading } = useAuth();
  const [roadmap, setRoadmap] = useState<RoadmapStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    async function fetchRoadmap() {
      if (user?.uid) {
        setLoading(true);
        try {
          const data = await getRoadmap(user.uid);
          setRoadmap(data);
        } catch (error) {
            toast({ title: "Error", description: "Failed to load roadmap.", variant: "destructive" });
        } finally {
          setLoading(false);
        }
      }
    }

    if (!authLoading) {
      if (user) {
        fetchRoadmap();
      } else {
        setLoading(false);
      }
    }
  }, [user, authLoading, toast]);

  const handleStepToggle = (stepId: string, completed: boolean) => {
    if (!user) return;
    
    // Optimistic update
    setRoadmap(prev => prev.map(step => step.id === stepId ? {...step, completed} : step));

    startTransition(async () => {
      try {
        await updateRoadmapStep(user.uid, stepId, completed);
      } catch (error) {
        toast({ title: "Error", description: "Failed to update step.", variant: "destructive" });
        // Revert optimistic update
        setRoadmap(prev => prev.map(step => step.id === stepId ? {...step, completed: !completed} : step));
      }
    });
  };

  const completedSteps = roadmap.filter(step => step.completed).length;
  const progressPercentage = roadmap.length > 0 ? (completedSteps / roadmap.length) * 100 : 0;

  return (
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">Your Learning Roadmap</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Follow these steps to level-up your skills and prepare for your future career.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Next Steps</CardTitle>
          <div className="flex items-center gap-4 pt-2">
            <Progress value={progressPercentage} className="w-full" />
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
              {completedSteps} / {roadmap.length}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <ul className="space-y-4">
              {roadmap.map(step => (
                <li key={step.id}>
                  <div
                    className={cn(
                        "flex items-start gap-4 rounded-lg border p-4 transition-colors",
                        step.completed && "bg-primary/10 border-primary/20"
                    )}
                  >
                    <Checkbox
                      id={`step-${step.id}`}
                      checked={step.completed}
                      onCheckedChange={(checked) => handleStepToggle(step.id, !!checked)}
                      className="mt-1"
                      disabled={isPending}
                    />
                    <div className="grid gap-1.5 flex-1">
                      <label
                        htmlFor={`step-${step.id}`}
                        className={cn("text-base font-semibold leading-none", step.completed && "line-through text-muted-foreground")}
                      >
                        {step.title}
                      </label>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                    {step.link && (
                      <a href={step.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        <ExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
