'use server';

/**
 * @fileOverview Generates a personalized learning roadmap based on a user's favorite subject.
 *
 * - generateLearningRoadmap - A function that generates a learning roadmap.
 * - GenerateLearningRoadmapInput - The input type for the generateLearningRoadmap function.
 * - GenerateLearningRoadmapOutput - The return type for the generateLearningRoadmap function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateLearningRoadmapInputSchema = z.object({
  favoriteSubject: z.string().describe("The user's favorite subject to base the roadmap on."),
});
export type GenerateLearningRoadmapInput = z.infer<typeof GenerateLearningRoadmapInputSchema>;

const RoadmapStepSchema = z.object({
  id: z.string().describe("A unique ID for the step (e.g., 'online-course', 'build-project')."),
  title: z.string().describe('The title of the roadmap step.'),
  description: z.string().describe('A short description of the roadmap step.'),
  completed: z.boolean().describe('Whether the step is completed. Default to false.'),
  link: z.string().optional().describe('An optional relevant link for the step.'),
});

const GenerateLearningRoadmapOutputSchema = z.array(RoadmapStepSchema);
export type GenerateLearningRoadmapOutput = z.infer<typeof GenerateLearningRoadmapOutputSchema>;

export async function generateLearningRoadmap(input: GenerateLearningRoadmapInput): Promise<GenerateLearningRoadmapOutput> {
  return generateLearningRoadmapFlow(input);
}

const learningRoadmapPrompt = ai.definePrompt({
  name: 'learningRoadmapPrompt',
  input: { schema: GenerateLearningRoadmapInputSchema },
  output: { schema: GenerateLearningRoadmapOutputSchema },
  prompt: `You are a career advisor. Generate a 3-4 step learning roadmap for a student whose favorite subject is {{{favoriteSubject}}}.
  
  For each step, provide:
  - a unique id (e.g., 'online-course', 'build-project')
  - a title
  - a short description
  - a 'completed' status, which should be 'false'
  - an optional relevant link to a helpful resource.
  
  Make the steps practical and actionable.`,
});

const generateLearningRoadmapFlow = ai.defineFlow(
  {
    name: 'generateLearningRoadmapFlow',
    inputSchema: GenerateLearningRoadmapInputSchema,
    outputSchema: GenerateLearningRoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await learningRoadmapPrompt(input);
    return output!;
  }
);
