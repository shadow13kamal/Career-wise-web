'use server';

/**
 * @fileOverview An AI agent that explains why a particular career fits a student's profile.
 *
 * - explainCareerFit - A function that generates an explanation of career fit.
 * - ExplainCareerFitInput - The input type for the explainCareerFit function.
 * - ExplainCareerFitOutput - The return type for the explainCareerFit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainCareerFitInputSchema = z.object({
  career: z.string().describe('The name of the career to explain the fit for.'),
  favoriteSubjects: z.string().describe('The student\'s favorite subjects.'),
  hobbies: z.string().describe('The student\'s hobbies.'),
  workStyle: z.string().describe('The student\'s preferred work style (Team or Solo).'),
  skills: z.string().describe('The student\'s skills (e.g., Communication, Coding, Creativity).'),
});
export type ExplainCareerFitInput = z.infer<typeof ExplainCareerFitInputSchema>;

const ExplainCareerFitOutputSchema = z.object({
  explanation: z.string().describe('A short explanation of why the career fits the student\'s profile.'),
});
export type ExplainCareerFitOutput = z.infer<typeof ExplainCareerFitOutputSchema>;

export async function explainCareerFit(input: ExplainCareerFitInput): Promise<ExplainCareerFitOutput> {
  return explainCareerFitFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainCareerFitPrompt',
  input: {schema: ExplainCareerFitInputSchema},
  output: {schema: ExplainCareerFitOutputSchema},
  prompt: `You are a career advisor. Explain why the following career fits the student's profile, using the provided information.

Career: {{{career}}}
Favorite Subjects: {{{favoriteSubjects}}}
Hobbies: {{{hobbies}}}
Work Style: {{{workStyle}}}
Skills: {{{skills}}}

Explanation:`,
});

const explainCareerFitFlow = ai.defineFlow(
  {
    name: 'explainCareerFitFlow',
    inputSchema: ExplainCareerFitInputSchema,
    outputSchema: ExplainCareerFitOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
