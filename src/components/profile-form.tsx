'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/context/auth-context';
import { Loader2, Atom, Milestone, Palette, BookOpen, Code, Users, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProfileFormValues } from '@/lib/types';
import { Card } from './ui/card';

const subjects = [
    { name: 'Math', icon: <Atom className="h-6 w-6" /> },
    { name: 'Science', icon: <Atom className="h-6 w-6" /> },
    { name: 'History', icon: <Milestone className="h-6 w-6" /> },
    { name: 'Art', icon: <Palette className="h-6 w-6" /> },
    { name: 'Literature', icon: <BookOpen className="h-6 w-6" /> },
    { name: 'Computer Science', icon: <Code className="h-6 w-6" /> }
];
const allSkills = ['Communication', 'Coding', 'Creativity', 'Problem Solving', 'Leadership'];
const workStyles = [
    { value: 'Team', label: 'Team', icon: <Users className="h-8 w-8 mb-2"/>, description: 'I thrive collaborating with others.' },
    { value: 'Solo', label: 'Solo', icon: <User className="h-8 w-8 mb-2"/>, description: 'I do my best work independently.' },
] as const;

const profileSchema = z.object({
  fullName: z.string().min(2, 'Name is too short').optional(),
  favoriteSubject: z.string({ required_error: 'Please select a subject.' }),
  hobbies: z.string().min(3, 'Hobbies must be at least 3 characters long.'),
  workStyle: z.enum(['Team', 'Solo'], { required_error: 'Please select a work style.' }),
  skills: z.array(z.string()).min(1, 'Please select at least one skill.'),
});

type ProfileFormProps = {
    onSubmit: (data: ProfileFormValues) => void;
    isSubmitting: boolean;
    initialData?: Partial<ProfileFormValues>;
    buttonText?: string;
}

export function ProfileForm({ onSubmit, isSubmitting, initialData, buttonText = 'Update Profile' }: ProfileFormProps) {
  const { profile } = useAuth();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: initialData?.fullName || '',
      favoriteSubject: initialData?.favoriteSubject || '',
      hobbies: initialData?.hobbies || '',
      workStyle: initialData?.workStyle,
      skills: initialData?.skills || [],
    },
    mode: 'onChange'
  });

  useEffect(() => {
    const data = initialData || profile;
    if (data) {
        form.reset({
            fullName: data.fullName || '',
            favoriteSubject: data.favoriteSubject,
            hobbies: data.hobbies || '',
            workStyle: data.workStyle,
            skills: data.skills
        });
    }
  }, [profile, initialData, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-10">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-lg font-semibold">Your Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. John Doe" {...field} className="mt-2 text-base h-12" />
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
                <FormLabel className="text-lg font-semibold">What topics spark your curiosity?</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-3">
                {subjects.map(({ name, icon }) => {
                    const isSelected = field.value === name;
                    return (
                    <Card
                        key={name}
                        onClick={() => field.onChange(name)}
                        className={cn(
                            "p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1",
                            isSelected ? "bg-primary text-primary-foreground border-primary" : "bg-secondary"
                        )}
                    >
                        <div className={cn("transition-colors", isSelected ? "text-primary-foreground" : "text-primary")}>{icon}</div>
                        <p className="font-semibold mt-2">{name}</p>
                    </Card>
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
                <FormLabel className="text-lg font-semibold">How do you recharge?</FormLabel>
                <FormControl>
                <Input placeholder="e.g., building apps, hiking, creative writing..." {...field} className="mt-2 text-base h-12" />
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
                <FormLabel className="text-lg font-semibold">What's your ideal environment?</FormLabel>
                 <FormControl>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                        {workStyles.map(style => {
                             const isSelected = field.value === style.value;
                             return (
                                <Card
                                    key={style.value}
                                    onClick={() => field.onChange(style.value)}
                                    className={cn(
                                        "p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1",
                                        isSelected ? "bg-primary text-primary-foreground border-primary" : "bg-secondary"
                                    )}
                                >
                                    {style.icon}
                                    <p className="font-semibold text-lg">{style.label}</p>
                                    <p className="text-sm mt-1">{style.description}</p>
                                </Card>
                             )
                        })}
                    </div>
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
                <FormLabel className="text-lg font-semibold">What are your superpowers?</FormLabel>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 pt-3">
                {allSkills.map((skill) => (
                    <FormField
                    key={skill}
                    control={form.control}
                    name="skills"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-lg border p-4 bg-secondary has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary transition-all">
                        <FormControl>
                            <Checkbox
                                checked={field.value?.includes(skill)}
                                onCheckedChange={(checked) => {
                                    return checked
                                    ? field.onChange([...(field.value || []), skill])
                                    : field.onChange(field.value?.filter((value) => value !== skill));
                                }}
                                className="border-muted-foreground data-[state=checked]:border-primary-foreground"
                            />
                        </FormControl>
                        <FormLabel className="font-semibold cursor-pointer">{skill}</FormLabel>
                        </FormItem>
                    )}
                    />
                ))}
                </div>
                <FormMessage />
            </FormItem>
            )}
        />
         <div className="flex justify-end pt-6">
            <Button type="submit" disabled={isSubmitting} size="lg" className="text-base">
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                {buttonText}
            </Button>
        </div>
      </form>
    </Form>
  );
}
