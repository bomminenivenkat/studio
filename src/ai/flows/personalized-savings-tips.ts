'use server';

/**
 * @fileOverview A flow for generating personalized savings tips based on user spending habits.
 *
 * - generateSavingsTips - A function that generates personalized savings tips.
 * - SavingsTipsInput - The input type for the generateSavingsTips function.
 * - SavingsTipsOutput - The return type for the generateSavingsTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SavingsTipsInputSchema = z.object({
  spendingData: z
    .string()
    .describe(
      'A detailed breakdown of the user\'s spending habits, including categories and amounts spent.'
    ),
});
export type SavingsTipsInput = z.infer<typeof SavingsTipsInputSchema>;

const SavingsTipsOutputSchema = z.object({
  savingsTips: z
    .string()
    .describe('Personalized tips for saving money based on spending habits.'),
});
export type SavingsTipsOutput = z.infer<typeof SavingsTipsOutputSchema>;

export async function generateSavingsTips(
  input: SavingsTipsInput
): Promise<SavingsTipsOutput> {
  return generateSavingsTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'savingsTipsPrompt',
  input: {schema: SavingsTipsInputSchema},
  output: {schema: SavingsTipsOutputSchema},
  prompt: `You are a personal finance advisor. Analyze the following spending data and provide personalized tips for saving money.

Spending Data:
{{{spendingData}}}

Tips:`,
});

const generateSavingsTipsFlow = ai.defineFlow(
  {
    name: 'generateSavingsTipsFlow',
    inputSchema: SavingsTipsInputSchema,
    outputSchema: SavingsTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
