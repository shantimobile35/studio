"use client";
import { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Play, Pause, RotateCcw } from "lucide-react";

export function TimerFeature() {
  const [initialDuration, setInitialDuration] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && !isPaused) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive, isPaused]);

  useEffect(() => {
    if (timeLeft <= 0 && isActive) {
      setIsActive(false);
      setIsPaused(true);
      if (intervalRef.current) clearInterval(intervalRef.current);
      // In a real app, you would play a sound.
      alert("Time's up!");
      setTimeLeft(initialDuration);
    }
  }, [timeLeft, isActive, initialDuration]);

  const handleStart = () => {
    if (initialDuration > 0) {
      setTimeLeft(initialDuration);
      setIsActive(true);
      setIsPaused(false);
    }
  };

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  const handleReset = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsActive(false);
    setIsPaused(true);
    setInitialDuration(0);
    setTimeLeft(0);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const minutes = parseInt(e.target.value, 10);
    const newTotalSeconds = isNaN(minutes) || minutes < 0 ? 0 : minutes * 60;
    setInitialDuration(newTotalSeconds);
    setTimeLeft(newTotalSeconds);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  return (
    <Card>
      <CardHeader><CardTitle>Timer</CardTitle></CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-8 py-16">
        <div className="text-8xl font-mono font-bold tracking-tighter">
          {formatTime(timeLeft)}
        </div>
        {!isActive && (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              placeholder="0"
              onChange={handleInputChange}
              className="w-32 text-center"
              min="0"
              aria-label="Set timer duration in minutes"
            />
            <Label>minutes</Label>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-center gap-4">
        {!isActive ? (
          <Button onClick={handleStart} size="lg" disabled={initialDuration <= 0}>
            <Play className="mr-2 h-5 w-5" /> Start
          </Button>
        ) : (
          <Button onClick={handlePauseResume} size="lg" variant="secondary">
            {isPaused ? <Play className="mr-2 h-5 w-5" /> : <Pause className="mr-2 h-5 w-5" />}
            {isPaused ? 'Resume' : 'Pause'}
          </Button>
        )}
        <Button onClick={handleReset} size="lg" variant="outline">
          <RotateCcw className="mr-2 h-5 w-5" /> Reset
        </Button>
      </CardFooter>
    </Card>
  );
}
