'use server';
/**
 * @fileOverview Generates custom sleep soundscapes based on user preferences.
 *
 * - generateSleepSoundscape - A function that generates a sleep soundscape.
 * - GenerateSleepSoundscapeInput - The input type for the generateSleepSoundscape function.
 * - GenerateSleepSoundscapeOutput - The return type for the generateSleepSoundscape function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateSleepSoundscapeInputSchema = z.object({
  soundscapeType: z
    .string()
    .describe(
      'The type of soundscape to generate (e.g., nature sounds, ambient music).'
    ),
});
export type GenerateSleepSoundscapeInput = z.infer<
  typeof GenerateSleepSoundscapeInputSchema
>;

const GenerateSleepSoundscapeOutputSchema = z.object({
  media: z.string().describe('The generated audio as a data URI.'),
});
export type GenerateSleepSoundscapeOutput = z.infer<
  typeof GenerateSleepSoundscapeOutputSchema
>;

export async function generateSleepSoundscape(
  input: GenerateSleepSoundscapeInput
): Promise<GenerateSleepSoundscapeOutput> {
  return generateSleepSoundscapeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSleepSoundscapePrompt',
  input: {schema: GenerateSleepSoundscapeInputSchema},
  prompt: `You are a sleep and relaxation expert. Your task is to generate a short, spoken-word guided meditation script that will help a user fall asleep.

The user has selected the following theme for their sleep soundscape: {{{soundscapeType}}}.

Based on this theme, create a calming and descriptive script. Use a soothing and gentle tone. Describe a peaceful scene. For example, if the theme is "Gentle Rain," you could describe the soft sound of rain on a windowpane and the feeling of being cozy indoors.

Do not include any sound effects in your response, only the spoken script. The output of this prompt will be converted to audio. Keep the script to a few sentences.`,
});

const generateSleepSoundscapeFlow = ai.defineFlow(
  {
    name: 'generateSleepSoundscapeFlow',
    inputSchema: GenerateSleepSoundscapeInputSchema,
    outputSchema: GenerateSleepSoundscapeOutputSchema,
  },
  async input => {
    const { text: script } = await prompt(input);
    const {media} = await ai.generate({
      model: ai.model('googleai/gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: script,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
