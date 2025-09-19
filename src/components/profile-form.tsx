'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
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

const subjects = ['Math', 'Science', 'History', 'Art', 'Literature', 'Computer Science'];
const allSkills = ['Communication', 'Coding', 'Creativity', 'Problem Solving', 'Leadership'];

const profileSchema = z.object({
  favoriteSubject: z.string({ required_error: 'Please select a subject.' }),
  hobbies: z.string().min(3, 'Hobbies must be at least 3 characters long.'),
  workStyle: z.enum(['Team', 'Solo'], { required_error: 'Please select a work style.' }),
  skills: z.array(z.string()).min(1, 'Please select at least one skill.'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

// This component is now used for two things:
// 1. The initial landing page (WelcomeStep) for logged-out users.
// 2. The multi-step profile creation form for logged-in users without a profile.
export function ProfileForm({ isSetupFlow = false }: { isSetupFlow?: boolean }) {
  const [step, setStep] = useState(isSetupFlow ? 1 : 0); // Start at step 1 if it's the setup flow
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      favoriteSubject: '',
      hobbies: '',
      workStyle: 'Team',
      skills: [],
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    if (!user) {
      toast({ title: 'Error', description: 'You must be signed in.', variant: 'destructive' });
      router.push('/login');
      return;
    }
    setIsSubmitting(true);
    try {
      const profileData = { ...data, favoriteSubjects: [data.favoriteSubject] };
      await saveUserProfile(user.uid, profileData);
      const recommendations = await generateCareerRecommendations({
          ...data,
          favoriteSubjects: [data.favoriteSubject],
      });
      await saveCareerRecommendations(user.uid, recommendations);
      toast({ title: 'Success', description: 'Your profile has been created!' });
      router.push('/dashboard');
      router.refresh();
    } catch (error) {
      toast({ title: 'Error', description: 'Failed to save profile or generate recommendations.', variant: 'destructive' });
      setIsSubmitting(false);
    }
  };

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const steps = [
    <WelcomeStep key="welcome" />,
    <SubjectsHobbiesStep key="subjects" form={form} nextStep={nextStep} prevStep={prevStep} />,
    <WorkStyleSkillsStep key="workstyle" form={form} prevStep={prevStep} />,
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          {isSubmitting ? (
            <LoadingState />
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                {steps[step]}
              </form>
            </Form>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const WelcomeStep = () => {
    const router = useRouter();
    return (
        <Card className="border-0 shadow-none bg-transparent">
        <CardHeader className="items-center text-center p-0 mb-8">
            <Image 
            src="https://picsum.photos/seed/career-compass/600/400"
            alt="A stylized compass pointing towards a bright future"
            width={600}
            height={400}
            className="rounded-lg mb-8"
            data-ai-hint="illustration compass"
            />
            <CardTitle className="text-4xl font-bold">Find Your True North</CardTitle>
            <CardDescription className="text-lg text-muted-foreground mt-2 max-w-sm">
            Navigating the world of careers can be tough. Let us be your compass.
            </CardDescription>
        </CardHeader>
        <CardFooter className="p-0">
            <Button onClick={() => router.push('/login')} className="w-full" size="lg">Chart My Course</Button>
        </CardFooter>
        </Card>
    );
};


const SubjectsHobbiesStep = ({ form, nextStep, prevStep }: { form: any; nextStep: () => void; prevStep: () => void }) => (
  <Card>
    <CardHeader>
      <CardTitle>Your Interests</CardTitle>
      <CardDescription>What do you enjoy learning and doing?</CardDescription>
    </CardHeader>
    <CardContent className="space-y-8">
      <FormField
        control={form.control}
        name="favoriteSubject"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Favorite Subject</FormLabel>
            <div className="grid grid-cols-2 gap-3 pt-2">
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
    </CardContent>
    <CardFooter className="flex justify-between">
      <Button type="button" variant="outline" onClick={prevStep}>Back</Button>
      <Button type="button" onClick={nextStep}>Next</Button>
    </CardFooter>
  </Card>
);


const WorkStyleSkillsStep = ({ form, prevStep }: { form: any; prevStep: () => void }) => (
  <Card>
    <CardHeader>
      <CardTitle>Your Style & Skills</CardTitle>
      <CardDescription>How do you work best and what are you good at?</CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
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
            <div className="grid grid-cols-2 gap-2">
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
                              ? field.onChange([...field.value, skill])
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
    </CardContent>
    <CardFooter className="flex justify-between">
      <Button type="button" variant="outline" onClick={prevStep}>Back</Button>
      <Button type="submit">Create My Profile</Button>
    </CardFooter>
  </Card>
);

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
