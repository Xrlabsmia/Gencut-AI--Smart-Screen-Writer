// @/app/actions.ts
'use server';

import {
  treatmentToScreenplay,
  type TreatmentToScreenplayInput,
} from '@/ai/flows/treatment-to-screenplay';
import {
  smartScriptGenerator,
  type SmartScriptGeneratorInput,
} from '@/ai/flows/smart-script-generator';
import {
  humanizeScript,
  type HumanizeScriptInput,
} from '@/ai/flows/humanize-script';

export async function generateScriptAction(
  inputType: 'treatment' | 'notes',
  data: { text: string; genre: string; tone: string }
): Promise<{ script: string } | { error: string }> {
  try {
    if (inputType === 'treatment') {
      const input: TreatmentToScreenplayInput = {
        treatment: data.text,
        genre: data.genre,
        tone: data.tone,
      };
      const result = await treatmentToScreenplay(input);
      return { script: result.screenplay };
    } else {
      const input: SmartScriptGeneratorInput = {
        notes: data.text,
      };
      const result = await smartScriptGenerator(input);
      return { script: result.formattedScript };
    }
  } catch (error) {
    console.error('Error generating script:', error);
    return { error: 'Failed to generate script. Please try again.' };
  }
}

export async function humanizeScriptAction(
  script: string
): Promise<{ script: string } | { error: string }> {
  try {
    const input: HumanizeScriptInput = { script };
    const result = await humanizeScript(input);
    return { script: result.humanizedScript };
  } catch (error) {
    console.error('Error humanizing script:', error);
    return { error: 'Failed to humanize script. Please try again.' };
  }
}
