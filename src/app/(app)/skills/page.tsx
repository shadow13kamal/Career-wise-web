
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { SkillsChart } from '@/components/skills-chart';
import { getSkillsAnalysis, saveSkillsAnalysis, getUserProfile, getAllUserRoadmaps, getCareer } from '@/lib/actions';
import type { SkillsAnalysis, UserRoadmap } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const defaultMarketDemand = [
  { subject: 'Communication', value: 85 },
  { subject: 'Coding', value: 90 },
  { subject: 'Creativity', value: 75 },
  { subject: 'Problem Solving', value: 95 },
  { subject: 'Leadership', value: 80 },
];

function RoadmapProgress() {
    const { user } = useAuth();
    const router = useRouter();
    const [roadmaps, setRoadmaps] = useState<{ careerId: string; roadmap: UserRoadmap; careerTitle: string; progress: number; }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProgress() {
            if (user?.uid) {
                const userRoadmaps = await getAllUserRoadmaps(user.uid);
                const roadmapsWithProgress = await Promise.all(userRoadmaps.map(async ({ careerId, roadmap, careerTitle }) => {
                    const career = await getCareer(careerId);
                    const allSteps = career?.sampleRoadmap.flatMap(m => m.steps) ?? [];
                    const completedStepsCount = allSteps.filter(step => roadmap.steps[step.id]?.completed).length;
                    const progress = allSteps.length > 0 ? (completedStepsCount / allSteps.length) * 100 : 0;
                    return { careerId, roadmap, careerTitle, progress };
                }));
                setRoadmaps(roadmapsWithProgress);
                setLoading(false);
            }
        }
        fetchProgress();
    }, [user]);

    if (loading) {
        return <Skeleton className="h-40 w-full" />;
    }

    if (roadmaps.length === 0) {
        return (
             <div className="text-center py-10 border-2 border-dashed rounded-2xl">
                <h2 className="text-xl font-semibold text-foreground">No Roadmaps Started</h2>
                <p className="text-muted-foreground mt-2">Once you start a career roadmap, your progress will appear here.</p>
                <Button onClick={() => router.push('/dashboard')} className="mt-6">
                    Explore Careers
                </Button>
            </div>
        );
    }
    
    return (
        <div className="space-y-4">
            {roadmaps.map(r => (
                <Card key={r.careerId} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                       <CardTitle className="text-xl">{r.careerTitle}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4 mb-2">
                             <Progress value={r.progress} />
                            <span className="font-bold text-primary">{Math.round(r.progress)}%</span>
                        </div>
                         <Button variant="link" className="p-0 h-auto" onClick={() => router.push(`/roadmap/${r.careerId}`)}>
                            Continue Learning
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}


export default function SkillsPage() {
  const { user, profile, setProfile } = useAuth();
  const [skillsData, setSkillsData] = useState<SkillsAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrGenerateData = async () => {
      if (user?.uid) {
        setLoading(true);
        let currentProfile = profile;
        if (!currentProfile) {
            currentProfile = await getUserProfile(user.uid);
            if (currentProfile) {
                setProfile(currentProfile);
            }
        }
        
        let data = await getSkillsAnalysis(user.uid);
        
        if (!data && currentProfile) {
          const userSkills = (currentProfile.skills || []).map(skill => ({
            subject: skill,
            value: Math.floor(Math.random() * 41) + 40, // Random value 40-80
          }));
          
          // Ensure all skills from market demand are present in user skills, with 0 value if not selected
          const allSkillNames = defaultMarketDemand.map(s => s.subject);
          const finalUserSkills = allSkillNames.map(name => {
              const userSkill = userSkills.find(s => s.subject === name);
              return userSkill || { subject: name, value: 20 }; // Give a base value
          });

          data = { userSkills: finalUserSkills, marketDemand: defaultMarketDemand };
          await saveSkillsAnalysis(user.uid, data);
        }
        setSkillsData(data);
        setLoading(false);
      }
    };

    if(user?.uid) {
      // Defer random data generation to client to avoid hydration errors
      fetchOrGenerateData();
    }
  }, [user, profile, setProfile]);

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-12">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Assessments</h1>
        <p className="text-lg text-muted-foreground mb-8">
            Track your skills and learning progress all in one place.
        </p>
      </div>

        <Card>
            <CardHeader>
            <CardTitle>Your Skills Radar</CardTitle>
            <CardDescription>
                This chart visualizes your self-assessed skills (blue) against the demand for those skills in the job market (orange).
            </CardDescription>
            </CardHeader>
            <CardContent>
            {loading || !skillsData ? (
                <Skeleton className="h-[400px] w-full" />
            ) : (
                <SkillsChart data={skillsData} />
            )}
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Roadmap Progress</CardTitle>
                <CardDescription>
                    Review your progress on the career roadmaps you've started.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <RoadmapProgress />
            </CardContent>
        </Card>
    </div>
  );
}
