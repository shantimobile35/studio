"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { generateSound } from "@/app/actions";
import { useEffect, useRef } from "react";
import Image from "next/image";
import placeholderImages from "@/lib/placeholder-images.json";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const initialState = {
  media: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Generating..." : "Generate Soundscape"}
    </Button>
  );
}

export function SleepSounds() {
  const [state, formAction] = useActionState(generateSound, initialState);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (state.media && audioRef.current) {
      audioRef.current.src = state.media;
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }
  }, [state.media]);
  
  const placeholderImage = placeholderImages.placeholderImages[0];

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>AI-Powered Sleep Sounds</CardTitle>
        <CardDescription>Generate a custom ambient soundscape to help you relax and fall asleep.</CardDescription>
      </CardHeader>
      <form action={formAction}>
        <CardContent className="space-y-6">
          <div className="relative h-48 w-full rounded-md overflow-hidden">
             <Image
                src={placeholderImage.imageUrl}
                alt={placeholderImage.description}
                fill
                style={{ objectFit: 'cover' }}
                data-ai-hint={placeholderImage.imageHint}
                className="transition-transform duration-300 hover:scale-105"
             />
             <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="soundscapeType">Choose a soundscape theme</Label>
            <Select name="soundscapeType" defaultValue="nature sounds">
              <SelectTrigger id="soundscapeType">
                <SelectValue placeholder="Select a theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nature sounds">Nature Sounds</SelectItem>
                <SelectItem value="rain">Gentle Rain</SelectItem>
                <SelectItem value="ocean waves">Ocean Waves</SelectItem>
                <SelectItem value="forest night">Forest at Night</SelectItem>
                <SelectItem value="ambient music">Ambient Music</SelectItem>
                <SelectItem value="white noise">White Noise</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {useFormStatus().pending && (
             <div className="space-y-3">
               <Skeleton className="h-12 w-full" />
               <p className="text-sm text-muted-foreground text-center animate-pulse">Your personal soundscape is being created by AI...</p>
             </div>
          )}

          {state.media && !useFormStatus().pending && (
            <div>
              <audio ref={audioRef} controls className="w-full">
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
          
          {state.error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>
                {state.error}
              </AlertDescription>
            </Alert>
          )}

        </CardContent>
        <CardFooter className="bg-muted/50 p-4">
          <SubmitButton />
        </CardFooter>
      </form>
    </Card>
  );
}
