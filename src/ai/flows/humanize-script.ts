'use server';

/**
 * @fileOverview A script humanization AI agent.
 *
 * - humanizeScript - A function that handles the script humanization process.
 * - HumanizeScriptInput - The input type for the humanizeScript function.
 * - HumanizeScriptOutput - The return type for the humanizeScript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HumanizeScriptInputSchema = z.object({
  script: z.string().describe('The screenplay script to be humanized.'),
});
export type HumanizeScriptInput = z.infer<typeof HumanizeScriptInputSchema>;

const HumanizeScriptOutputSchema = z.object({
  humanizedScript: z.string().describe('The humanized screenplay script.'),
});
export type HumanizeScriptOutput = z.infer<typeof HumanizeScriptOutputSchema>;

export async function humanizeScript(input: HumanizeScriptInput): Promise<HumanizeScriptOutput> {
  return humanizeScriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'humanizeScriptPrompt',
  input: {schema: HumanizeScriptInputSchema},
  output: {schema: HumanizeScriptOutputSchema},
  prompt: `Take the following screenplay and rewrite it to sound like it was written by a skilled human screenwriter. Maintain:\n\nScene headers, character formatting, tone tags, and [[END SCENE]] markers\nImprove:\n\nRhythm, dialogue spontaneity, sentence variety\n\nReduce robotic or repetitive phrasing\n\nReturn only the fully humanized script.\n\nScreenplay:\n{{{script}}}`,
});

const humanizeScriptFlow = ai.defineFlow(
  {
    name: 'humanizeScriptFlow',
    inputSchema: HumanizeScriptInputSchema,
    outputSchema: HumanizeScriptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
