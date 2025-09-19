'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/context/auth-context';
import { saveUserProfile, saveCareerRecommendations } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { generateCareerRecommendations } from '@/ai/flows/generate-career-recommendations';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { UserProfile } from '@/lib/types';


const subjects = ['Math', 'Science', 'History', 'Art', 'Literature', 'Computer Science'];
const allSkills = ['Communication', 'Coding', 'Creativity', 'Problem Solving', 'Leadership'];

const profileSchema = z.object({
  fullName: z.string().min(2, 'Name is too short').optional(),
  favoriteSubject: z.string({ required_error: 'Please select a subject.' }),
  hobbies: z.string().min(3, 'Hobbies must be at least 3 characters long.'),
  workStyle: z.enum(['Team', 'Solo'], { required_error: 'Please select a work style.' }),
  skills: z.array(z.string()).min(1, 'Please select at least one skill.'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;


export function ProfileForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, profile, setProfile } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      favoriteSubject: '',
      hobbies: '',
      workStyle: 'Team',
      skills: [],
    },
    mode: 'onChange'
  });

  useEffect(() => {
    if (profile) {
        form.reset({
            fullName: profile.fullName || '',
            favoriteSubject: profile.favoriteSubject,
            hobbies: profile.hobbies,
            workStyle: profile.workStyle,
            skills: profile.skills
        });
    }
  }, [profile, form]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!user) {
      toast({ title: 'Error', description: 'You must be signed in.', variant: 'destructive' });
      router.push('/login');
      return;
    }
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

      toast({ title: 'Success', description: 'Your profile has been saved!' });
      router.push('/dashboard');
    } catch (error) {
      console.error(error);
      toast({ title: 'Error', description: 'Failed to save profile or generate recommendations.', variant: 'destructive' });
    } finally {
        setIsSubmitting(false);
    }
  };

  const isUpdateMode = !!profile;

  if (!isUpdateMode && isSubmitting) {
    return <LoadingState />
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
            control={form.control}
            name="favoriteSubject"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Favorite Subject</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                {subjects.map((subject) => {
                    const isSelected = field.value === subject;
                    return (
                    <Button
                        key={subject}
                        type="button"
                        variant={isSelected ? "default" : "secondary"}
                        className={cn(
                            "font-normal justify-start h-12 text-base",
                            isSelected && "font-semibold"
                        )}
                        onClick={() => {
                        field.onChange(subject);
                        }}
                    >
                        {subject}
                    </Button>
                    );
                })}
                </div>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="hobbies"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Hobbies & Passions</FormLabel>
                <FormControl>
                <Input placeholder="e.g., playing guitar, video games, hiking" {...field} />
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="workStyle"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Preferred Work Style</FormLabel>
                <FormControl>
                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                    <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                        <RadioGroupItem value="Team" />
                    </FormControl>
                    <FormLabel className="font-normal">Team</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                        <RadioGroupItem value="Solo" />
                    </FormControl>
                    <FormLabel className="font-normal">Solo</FormLabel>
                    </FormItem>
                </RadioGroup>
                </FormControl>
                <FormMessage />
            </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="skills"
            render={() => (
            <FormItem>
                <FormLabel>Your Skills</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {allSkills.map((skill) => (
                    <FormField
                    key={skill}
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                        <FormControl>
                            <Checkbox
                            checked={field.value?.includes(skill)}
                            onCheckedChange={(checked) => {
                                return checked
                                ? field.onChange([...(field.value || []), skill])
                                : field.onChange(field.value?.filter((value) => value !== skill));
                            }}
                            />
                        </FormControl>
                        <FormLabel className="font-normal">{skill}</FormLabel>
                        </FormItem>
                    )}
                    />
                ))}
                </div>
                <FormMessage />
            </FormItem>
            )}
        />
         <div className="flex justify-end">
            <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                {isUpdateMode ? 'Update Profile' : 'Create My Profile'}
            </Button>
        </div>
      </form>
    </Form>
  );
}

const LoadingState = () => (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Charting Your Course...</CardTitle>
        <CardDescription className="text-center">Our AI is analyzing your profile to find the best career paths for you.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-4 py-12">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="text-muted-foreground">This may take a moment.</p>
      </CardContent>
    </Card>
);
