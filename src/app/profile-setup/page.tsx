'use client';

import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ProfileForm } from '@/components/profile-form';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { saveUserProfile, saveCareerRecommendations } from '@/lib/actions';
import { generateCareerRecommendations } from '@/ai/flows/generate-career-recommendations';
import type { UserProfile, ProfileFormValues } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const LoadingState = () => (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <Card className="max-w-lg w-full">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">Charting Your Course...</CardTitle>
                <CardDescription className="text-center">Our AI is analyzing your profile to find the best career paths for you.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4 py-12">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="text-muted-foreground">This may take a moment.</p>
            </CardContent>
        </Card>
    </div>
);


export default function ProfileSetupPage() {
  const { user, profile, loading, setProfile } = useAuth();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace('/');
      } else if (user && profile) {
        router.replace('/dashboard');
      }
    }
  }, [loading, user, profile, router]);
  
  const handleProfileSubmit = async (data: ProfileFormValues) => {
    if (!user) {
      toast({ title: 'Error', description: 'You must be signed in.', variant: 'destructive' });
      router.push('/login');
      return;
    }
    setIsSubmitting(true);
    try {
      const profileData: UserProfile = { 
        ...profile, 
        ...data, 
        favoriteSubjects: [data.favoriteSubject],
        fullName: data.fullName || profile?.fullName 
      };
      await saveUserProfile(user.uid, profileData);
      setProfile(profileData);
      
      const recommendations = await generateCareerRecommendations({
          favoriteSubjects: [data.favoriteSubject],
          hobbies: data.hobbies,
          workStyle: data.workStyle,
          skills: data.skills,
      });
      await saveCareerRecommendations(user.uid, recommendations);

      toast({ title: 'Success', description: 'Your profile has been saved!' });
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
      toast({ title: 'Error', description: 'Failed to save profile or generate recommendations.', variant: 'destructive' });
    } finally {
        setIsSubmitting(false);
    }
  };


  if (loading || !user || (user && profile)) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg text-muted-foreground">Please wait...</p>
      </div>
    );
  }
  
  if (isSubmitting) {
      return <LoadingState />;
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-foreground tracking-tight">Calibrate Your Compass</h1>
            <p className="text-lg text-muted-foreground mt-3">
                Tell us about yourself, and we&apos;ll reveal the career paths that align with your unique talents and passions.
            </p>
        </div>
        <ProfileForm 
            onSubmit={handleProfileSubmit} 
            isSubmitting={isSubmitting}
            buttonText="Chart My Course"
        />
    </div>
  );
}
