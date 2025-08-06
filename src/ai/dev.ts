import { config } from 'dotenv';
config();

import '@/ai/flows/treatment-to-screenplay.ts';
import '@/ai/flows/humanize-script.ts';
import '@/ai/flows/smart-script-generator.ts';