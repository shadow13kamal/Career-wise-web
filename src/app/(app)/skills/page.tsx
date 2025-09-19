'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { SkillsChart } from '@/components/skills-chart';
import { getSkillsAnalysis, saveSkillsAnalysis, getUserProfile } from '@/lib/actions';
import type { SkillsAnalysis } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const defaultMarketDemand = [
  { subject: 'Communication', value: 85 },
  { subject: 'Coding', value: 90 },
  { subject: 'Creativity', value: 75 },
  { subject: 'Problem Solving', value: 95 },
  { subject: 'Leadership', value: 80 },
];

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
          const userSkills = currentProfile.skills.map(skill => ({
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
    <div className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold text-foreground mb-2">Skills Analysis</h1>
      <p className="text-lg text-muted-foreground mb-8">
        See how your skills stack up against current market demand.
      </p>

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
    </div>
  );
}
