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

const CareerRecommendationSchema = z.object({
  jobTitle: z.string().describe('Recommended job title'),
  fitPercentage: z.number().describe('Percentage indicating how well the job fits the user'),
  shortDescription: z.string().describe('Short description of why the job fits the user'),
});

const CareerRecommendationsOutputSchema = z.array(CareerRecommendationSchema);
export type CareerRecommendationsOutput = z.infer<typeof CareerRecommendationsOutputSchema>;

export async function generateCareerRecommendations(input: CareerRecommendationsInput): Promise<CareerRecommendationsOutput> {
  return generateCareerRecommendationsFlow(input);
}

const careerRecommendationsPrompt = ai.definePrompt({
  name: 'careerRecommendationsPrompt',
  input: {schema: CareerRecommendationsInputSchema},
  output: {schema: CareerRecommendationsOutputSchema},
  prompt: `You are a career counselor. Based on the user profile below, generate 3-4 diverse career recommendations. For each recommendation, provide a job title, a fit percentage (between 70 and 95), and a brief, one-sentence description explaining why it's a good fit.

User Profile:
- Favorite Subjects: {{#each favoriteSubjects}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
- Hobbies: {{{hobbies}}}
- Work Style: {{{workStyle}}}
- Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
`,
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
