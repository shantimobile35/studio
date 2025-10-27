"use client";
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';

const timezones = [
  { city: 'New York', tz: 'America/New_York', country: 'USA' },
  { city: 'London', tz: 'Europe/London', country: 'UK' },
  { city: 'Tokyo', tz: 'Asia/Tokyo', country: 'Japan' },
  { city: 'Kolkata', tz: 'Asia/Kolkata', country: 'India' },
  { city: 'Sydney', tz: 'Australia/Sydney', country: 'Australia' },
  { city: 'Paris', tz: 'Europe/Paris', country: 'France' },
];

type TimeInfo = {
    time: string;
    date: string;
    offset: string;
    ampm: string;
};

export function WorldClock() {
  const [times, setTimes] = useState<Record<string, TimeInfo> | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    function getTimeInZone(tz: string): TimeInfo {
      const now = new Date();
      const time = now.toLocaleTimeString('en-US', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      const ampm = now.toLocaleTimeString('en-US', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).slice(-2);
      const date = now.toLocaleDateString('en-US', { timeZone: tz, weekday: 'short', month: 'short', day: 'numeric' });
      const offset = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'shortOffset' }).format(now).split(' ')[1];

      return { time, date, offset, ampm };
    }

    const updateTimes = () => {
        const newTimes: Record<string, TimeInfo> = {};
        timezones.forEach(({ tz }) => {
            newTimes[tz] = getTimeInZone(tz);
        });
        setTimes(newTimes);
    };

    updateTimes(); 
    const timerId = setInterval(updateTimes, 1000); 

    return () => clearInterval(timerId);
  }, [isClient]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>World Clock</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {timezones.map((zone, index) => (
          <div key={zone.tz}>
            <div className="flex items-center justify-between p-2 rounded-lg">
              <div>
                <p className="font-semibold text-lg">{zone.city}</p>
                {isClient && times ? (
                  <p className="text-sm text-muted-foreground">{times[zone.tz]?.date}</p>
                ) : (
                  <Skeleton className="h-4 w-24 mt-1" />
                )}
              </div>
              <div className="text-right flex items-end gap-2">
                {isClient && times ? (
                  <>
                    <p className="text-3xl font-mono tracking-wider font-bold">{times[zone.tz]?.time}</p>
                    <div className="flex flex-col items-start w-14">
                        <p className="font-semibold">{times[zone.tz]?.ampm}</p>
                        <p className="text-sm text-muted-foreground">{times[zone.tz]?.offset}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <Skeleton className="h-8 w-40" />
                    <div className="flex flex-col items-start w-14">
                      <Skeleton className="h-5 w-8" />
                      <Skeleton className="h-4 w-12 mt-1" />
                    </div>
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
