"use client";
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

const timezones = [
  { city: 'New York', tz: 'America/New_York', country: 'USA' },
  { city: 'London', tz: 'Europe/London', country: 'UK' },
  { city: 'Tokyo', tz: 'Asia/Tokyo', country: 'Japan' },
  { city: 'Sydney', tz: 'Australia/Sydney', country: 'Australia' },
  { city: 'Paris', tz: 'Europe/Paris', country: 'France' },
];

type TimeInfo = {
    time: string;
    date: string;
    offset: string;
};

function getTimeInZone(tz: string): TimeInfo {
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
  const date = now.toLocaleDateString('en-US', { timeZone: tz, weekday: 'short', month: 'short', day: 'numeric' });
  const offset = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' }).format(now).split(' ')[1];

  return { time, date, offset };
}

export function WorldClock() {
  const [times, setTimes] = useState<Record<string, TimeInfo> | null>(null);

  useEffect(() => {
    // Initial fetch on mount (client-side only)
    const initialTimes: Record<string, TimeInfo> = {};
    timezones.forEach(({ tz }) => {
      initialTimes[tz] = getTimeInZone(tz);
    });
    setTimes(initialTimes);
    
    // Update every second
    const timerId = setInterval(() => {
      setTimes(currentTimes => {
        const newTimes = { ...currentTimes };
        timezones.forEach(({ tz }) => {
          newTimes[tz] = getTimeInZone(tz);
        });
        return newTimes as Record<string, TimeInfo>;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>World Clock</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {timezones.map((zone, index) => (
          <div key={zone.tz}>
            <div className="flex items-center justify-between p-2 rounded-lg transition-colors hover:bg-muted/50">
              <div className="flex-1">
                <p className="font-semibold">{zone.city}</p>
                {times ? (
                  <p className="text-sm text-muted-foreground">{times[zone.tz]?.date}</p>
                ) : (
                  <Skeleton className="h-4 w-24 mt-1" />
                )}
              </div>
              <div className="text-right">
                {times ? (
                  <>
                    <p className="text-2xl font-mono tracking-wider font-bold">{times[zone.tz]?.time}</p>
                    <p className="text-sm text-muted-foreground">{times[zone.tz]?.offset}</p>
                  </>
                ) : (
                  <>
                    <Skeleton className="h-7 w-32" />
                    <Skeleton className="h-4 w-12 mt-1 ml-auto" />
                  </>
                )}
              </div>
            </div>
            {index < timezones.length - 1 && <Separator />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
