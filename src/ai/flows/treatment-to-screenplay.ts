'use server';
/**
 * @fileOverview Converts a treatment into a screenplay.
 *
 * - treatmentToScreenplay - A function that handles the conversion of a treatment to a screenplay.
 * - TreatmentToScreenplayInput - The input type for the treatmentToScreenplay function.
 * - TreatmentToScreenplayOutput - The return type for the treatmentToScreenplay function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TreatmentToScreenplayInputSchema = z.object({
  treatment: z
    .string()
    .describe("The film treatment, synopsis, or scene outline. Can be text or the contents of a PDF."),
  genre: z.string().optional().describe("The genre of the screenplay."),
  tone: z.string().optional().describe("The tone of the screenplay (e.g., tense, hopeful)."),
});
export type TreatmentToScreenplayInput = z.infer<typeof TreatmentToScreenplayInputSchema>;

const TreatmentToScreenplayOutputSchema = z.object({
  screenplay: z.string().describe("The full screenplay, formatted with scene headers, character dialogue, action lines, emotional tone tags, and scene breaks."),
});
export type TreatmentToScreenplayOutput = z.infer<typeof TreatmentToScreenplayOutputSchema>;

export async function treatmentToScreenplay(input: TreatmentToScreenplayInput): Promise<TreatmentToScreenplayOutput> {
  return treatmentToScreenplayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'treatmentToScreenplayPrompt',
  input: {schema: TreatmentToScreenplayInputSchema},
  output: {schema: TreatmentToScreenplayOutputSchema},
  prompt: `You are an expert screenwriter. Convert the following treatment into a full screenplay, formatted with:

*   Scene headers (INT./EXT. – LOCATION – TIME)
*   Character dialogue
*   Action lines
*   Emotional tone tags (e.g., [Tense], [Hopeful])
*   Scene breaks ([[END SCENE]])

Here is the treatment:

{{treatment}}

Genre: {{genre}}
Tone: {{tone}}
`,
});

const treatmentToScreenplayFlow = ai.defineFlow(
  {
    name: 'treatmentToScreenplayFlow',
    inputSchema: TreatmentToScreenplayInputSchema,
    outputSchema: TreatmentToScreenplayOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
