// src/ai/flows/generate-career-recommendations.ts
'use server';

/**
 * @fileOverview Generates personalized career recommendations based on user profile data.
 *
 * - generateCareerRecommendations - A function that generates career recommendations.
 * - CareerRecommendationsInput - The input type for the generateCareerRecommendations function.
 * - CareerRecommendationsOutput - The return type for the generateCareerRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerRecommendationsInputSchema = z.object({
  favoriteSubjects: z.array(z.string()).describe('List of favorite subjects of the user'),
  hobbies: z.string().describe('Hobbies of the user'),
  workStyle: z.enum(['Team', 'Solo']).describe('Preferred work style of the user'),
  skills: z.array(z.string()).describe('List of skills possessed by the user'),
});
export type CareerRecommendationsInput = z.infer<typeof CareerRecommendationsInputSchema>;

const CareerRecommendationsOutputSchema = z.array(
  z.object({
    jobTitle: z.string().describe('Recommended job title'),
    fitPercentage: z.number().describe('Percentage indicating how well the job fits the user'),
    shortDescription: z.string().describe('Short description of why the job fits the user'),
  })
);
export type CareerRecommendationsOutput = z.infer<typeof CareerRecommendationsOutputSchema>;

export async function generateCareerRecommendations(input: CareerRecommendationsInput): Promise<CareerRecommendationsOutput> {
  return generateCareerRecommendationsFlow(input);
}

const careerRecommendationsPrompt = ai.definePrompt({
  name: 'careerRecommendationsPrompt',
  input: {schema: CareerRecommendationsInputSchema},
  output: {schema: CareerRecommendationsOutputSchema},
  prompt: `You are a career counselor providing personalized career recommendations based on a student's profile.

  Consider the following information about the student:
  - Favorite Subjects: {{favoriteSubjects}}
  - Hobbies: {{hobbies}}
  - Work Style: {{workStyle}}
  - Skills: {{skills}}

  Generate a list of 3-4 potential career paths that align with their profile. For each career, provide a job title, a fit percentage (as a number between 0 and 100), and a short description of why it fits the student.

  Format the output as a JSON array of career objects.`,
});

const generateCareerRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateCareerRecommendationsFlow',
    inputSchema: CareerRecommendationsInputSchema,
    outputSchema: CareerRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await careerRecommendationsPrompt(input);
    return output!;
  }
);
