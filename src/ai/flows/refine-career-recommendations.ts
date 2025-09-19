'use server';

/**
 * @fileOverview A Genkit flow for refining career recommendations based on user interactions.
 * This flow uses the RefineCareerRecommendations tool to get better career recommendations based on previous selections.
 *
 * This file exports:
 * - `refineCareerRecommendations`: The main function to refine career recommendations.
 * - `RefineCareerRecommendationsInput`: The input type for the refineCareerRecommendations function.
 * - `RefineCareerRecommendationsOutput`: The output type for the refineCareerRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineCareerRecommendationsInputSchema = z.object({
  userProfile: z.string().describe('The user profile data as a JSON string, including favorite subjects, hobbies, work style, and skills.'),
  previousRecommendations: z.string().describe('The previous career recommendations as a JSON string.'),
  clickedCareer: z.string().describe('The job title of the career the user clicked on.'),
});
export type RefineCareerRecommendationsInput = z.infer<typeof RefineCareerRecommendationsInputSchema>;

const RefineCareerRecommendationsOutputSchema = z.object({
  refinedRecommendations: z.string().describe('The refined career recommendations as a JSON string.'),
});
export type RefineCareerRecommendationsOutput = z.infer<typeof RefineCareerRecommendationsOutputSchema>;

export async function refineCareerRecommendations(input: RefineCareerRecommendationsInput): Promise<RefineCareerRecommendationsOutput> {
  return refineCareerRecommendationsFlow(input);
}

const refineCareerRecommendationsPrompt = ai.definePrompt({
  name: 'refineCareerRecommendationsPrompt',
  input: {schema: RefineCareerRecommendationsInputSchema},
  output: {schema: RefineCareerRecommendationsOutputSchema},
  prompt: `You are a career advisor. Given a user profile, their previous career recommendations, and the career they clicked on, refine the career recommendations to better suit their interests.

User Profile: {{{userProfile}}}
Previous Career Recommendations: {{{previousRecommendations}}}
Clicked Career: {{{clickedCareer}}}

Refined Career Recommendations:`,
});

const refineCareerRecommendationsFlow = ai.defineFlow(
  {
    name: 'refineCareerRecommendationsFlow',
    inputSchema: RefineCareerRecommendationsInputSchema,
    outputSchema: RefineCareerRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await refineCareerRecommendationsPrompt(input);
    return output!;
  }
);
