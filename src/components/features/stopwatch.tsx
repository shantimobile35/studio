"use client";
import { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Play, Pause, RotateCcw, Flag } from "lucide-react";

export function StopwatchFeature() {
  const [time, setTime] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isActive) {
      const startTime = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isActive]);

  const handleStartStop = () => setIsActive(!isActive);

  const handleReset = () => {
    setIsActive(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    if (isActive) {
      setLaps(prevLaps => [time, ...prevLaps]);
    }
  };

  const formatTime = (ms: number) => {
    const minutes = String(Math.floor((ms / 60000) % 60)).padStart(2, '0');
    const seconds = String(Math.floor((ms / 1000) % 60)).padStart(2, '0');
    const milliseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
    return `${minutes}:${seconds}.${milliseconds}`;
  };
  
  const getLapTime = (lap: number, index: number) => {
    const previousLap = laps[index + 1] || 0;
    return lap - previousLap;
  };

  return (
    <Card>
      <CardHeader><CardTitle>Stopwatch</CardTitle></CardHeader>
      <CardContent className="flex flex-col items-center justify-center space-y-6 py-12">
        <div className="text-5xl font-mono font-bold tracking-tighter">
          {formatTime(time)}
        </div>
        <div className="flex w-full items-center justify-around">
            <Button onClick={handleReset} variant="outline" size="icon" className="w-16 h-16 rounded-full flex flex-col items-center justify-center gap-1" disabled={isActive && time > 0}>
                <RotateCcw className="h-5 w-5" />
                <span>Reset</span>
            </Button>
            <Button onClick={handleLap} variant="secondary" size="icon" className="w-16 h-16 rounded-full flex flex-col items-center justify-center gap-1" disabled={!isActive}>
                <Flag className="h-5 w-5" />
                <span>Lap</span>
            </Button>
            <Button onClick={handleStartStop} size="icon" className="w-16 h-16 rounded-full flex flex-col items-center justify-center gap-1"
              style={{ 
                backgroundColor: isActive ? 'hsl(var(--destructive))' : 'hsl(var(--primary))',
                color: isActive ? 'hsl(var(--destructive-foreground))' : 'hsl(var(--primary-foreground))'
              }}
            >
                {isActive ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                <span>{isActive ? 'Pause' : 'Start'}</span>
            </Button>
        </div>
      </CardContent>
      {laps.length > 0 && (
        <CardContent>
          <ScrollArea className="h-48">
            <Table>
              <TableHeader className="sticky top-0 bg-card">
                <TableRow>
                  <TableHead className="w-[100px]">Lap</TableHead>
                  <TableHead>Lap Time</TableHead>
                  <TableHead className="text-right">Total Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {laps.map((lap, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{laps.length - index}</TableCell>
                    <TableCell>{formatTime(getLapTime(lap, index))}</TableCell>
                    <TableCell className="text-right">{formatTime(lap)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      )}
    </Card>
  );
}
