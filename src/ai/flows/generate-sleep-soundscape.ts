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
  output: {schema: GenerateSleepSoundscapeOutputSchema},
  prompt: `Generate a custom sleep soundscape based on the user's preferences. The soundscape type is: {{{soundscapeType}}}.  Respond in spoken audio form.  Ensure the audio is relaxing and promotes sleep. Do not include any speech.`,
});

const generateSleepSoundscapeFlow = ai.defineFlow(
  {
    name: 'generateSleepSoundscapeFlow',
    inputSchema: GenerateSleepSoundscapeInputSchema,
    outputSchema: GenerateSleepSoundscapeOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: ai.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: prompt.prompt(input),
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

