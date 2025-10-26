"use server";
import { generateSleepSoundscape } from "@/ai/flows/generate-sleep-soundscape";
import { z } from "zod";

const soundscapeSchema = z.object({
  soundscapeType: z.string().min(1, "Please select a soundscape type."),
});

export async function generateSound(prevState: any, formData: FormData) {
  const validatedFields = soundscapeSchema.safeParse({
    soundscapeType: formData.get('soundscapeType'),
  });

  if (!validatedFields.success) {
    return {
      error: "Invalid input.",
    };
  }

  try {
    const result = await generateSleepSoundscape({ soundscapeType: validatedFields.data.soundscapeType });
    return {
      media: result.media,
    };
  } catch (e) {
    console.error(e);
    return {
      error: "Failed to generate soundscape. Please try again.",
    };
  }
}
