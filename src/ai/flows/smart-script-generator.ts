'use server';

/**
 * @fileOverview Smart Script Generator AI agent.
 *
 * - smartScriptGenerator - A function that handles the script generation process.
 * - SmartScriptGeneratorInput - The input type for the smartScriptGenerator function.
 * - SmartScriptGeneratorOutput - The return type for the smartScriptGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartScriptGeneratorInputSchema = z.object({
  notes: z.string().describe('Raw notes or dialogue ideas to format into a screenplay.'),
});
export type SmartScriptGeneratorInput = z.infer<typeof SmartScriptGeneratorInputSchema>;

const SmartScriptGeneratorOutputSchema = z.object({
  formattedScript: z.string().describe('The formatted screenplay.'),
});
export type SmartScriptGeneratorOutput = z.infer<typeof SmartScriptGeneratorOutputSchema>;

export async function smartScriptGenerator(input: SmartScriptGeneratorInput): Promise<SmartScriptGeneratorOutput> {
  return smartScriptGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartScriptGeneratorPrompt',
  input: {schema: SmartScriptGeneratorInputSchema},
  output: {schema: SmartScriptGeneratorOutputSchema},
  prompt: `You are an expert screenwriter. Please take the following raw notes and format them into a professional screenplay structure, including scene headers, character dialogue, action lines, and tone tags. Use screenplay syntax, preserve tone tags and breaks.

Notes: {{{notes}}}`,
});

const smartScriptGeneratorFlow = ai.defineFlow(
  {
    name: 'smartScriptGeneratorFlow',
    inputSchema: SmartScriptGeneratorInputSchema,
    outputSchema: SmartScriptGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
