
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { Loader2, User, History } from 'lucide-react';
import { ProfileForm } from '@/components/profile-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getSimulationHistory, saveCareerRecommendations, saveUserProfile } from '@/lib/actions';
import type { SimulationResult, UserProfile, ProfileFormValues } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { useToast } from '@/hooks/use-toast';
import { generateCareerRecommendations } from '@/ai/flows/generate-career-recommendations';

function SimulationHistory() {
    const { user } = useAuth();
    const [history, setHistory] = useState<SimulationResult[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.uid) {
            getSimulationHistory(user.uid)
                .then(setHistory)
                .finally(() => setLoading(false));
        }
    }, [user]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-40">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }
    
    if (history.length === 0) {
        return <p className="text-center text-muted-foreground py-8">You haven't completed any simulations yet.</p>
    }

    return (
        <ScrollArea className="h-96">
            <div className="space-y-4">
                {history.map(item => (
                    <div key={item.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-semibold text-lg">{item.careerId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</h3>
                                <p className="text-sm text-muted-foreground">{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</p>
                            </div>
                            <Badge variant="secondary">{Object.keys(item.score).length > 0 ? Object.keys(item.score).reduce((a, b) => item.score[a] > item.score[b] ? a : b) : 'N/A'}</Badge>
                        </div>
                        <p className="mt-2 text-sm">{item.insight}</p>
                    </div>
                ))}
            </div>
        </ScrollArea>
    );
}


export default function ProfilePage() {
    const { user, profile, loading, setProfile } = useAuth();
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        if (!loading && !user) {
            router.replace('/login');
        }
    }, [loading, user, router]);
    
    const handleProfileUpdate = async (data: ProfileFormValues) => {
        if (!user) return;
        setIsSubmitting(true);
        try {
            const profileData: UserProfile = { ...profile, ...data, favoriteSubjects: [data.favoriteSubject] };
            await saveUserProfile(user.uid, profileData);
            setProfile(profileData);

            const recommendations = await generateCareerRecommendations({
                favoriteSubjects: [data.favoriteSubject],
                hobbies: data.hobbies,
                workStyle: data.workStyle,
                skills: data.skills,
            });
            await saveCareerRecommendations(user.uid, recommendations);

            toast({ title: 'Success!', description: 'Your profile and recommendations have been updated.' });
            router.push('/dashboard');
        } catch (error) {
            toast({ title: 'Error', description: 'Could not update your profile.', variant: 'destructive' });
        } finally {
            setIsSubmitting(false);
        }
    }


    if (loading || !user) {
        return (
            <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4 md:p-8">
             <h1 className="text-3xl font-bold text-foreground mb-2">Profile & Settings</h1>
             <p className="text-lg text-muted-foreground mb-8">
                Manage your profile, view your history, and configure your settings.
            </p>
            <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto md:mx-0">
                    <TabsTrigger value="profile"><User className="mr-2 h-4 w-4"/> Profile</TabsTrigger>
                    <TabsTrigger value="history"><History className="mr-2 h-4 w-4"/> Simulation History</TabsTrigger>
                </TabsList>
                <TabsContent value="profile">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Compass</CardTitle>
                            <CardDescription>This information helps us find the best career matches for you.</CardDescription>
                        </CardHeader>
                        <CardContent>
                           <ProfileForm 
                                onSubmit={handleProfileUpdate}
                                isSubmitting={isSubmitting}
                                initialData={profile || undefined}
                                buttonText="Update My Compass"
                           />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="history">
                     <Card>
                        <CardHeader>
                            <CardTitle>Simulation History</CardTitle>
                            <CardDescription>Review the results from your past career simulations.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <SimulationHistory />
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
