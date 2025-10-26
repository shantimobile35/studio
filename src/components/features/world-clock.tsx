"use client";
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator';

const timezones = [
  { city: 'New York', tz: 'America/New_York', country: 'USA' },
  { city: 'London', tz: 'Europe/London', country: 'UK' },
  { city: 'Tokyo', tz: 'Asia/Tokyo', country: 'Japan' },
  { city: 'Sydney', tz: 'Australia/Sydney', country: 'Australia' },
  { city: 'Paris', tz: 'Europe/Paris', country: 'France' },
];

function getTimeInZone(tz: string) {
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
  const [times, setTimes] = useState(() => 
    timezones.reduce((acc, { tz }) => ({ ...acc, [tz]: getTimeInZone(tz) }), {})
  );

  useEffect(() => {
    const timerId = setInterval(() => {
      setTimes(currentTimes => {
        const newTimes = { ...currentTimes };
        timezones.forEach(({ tz }) => {
          newTimes[tz] = getTimeInZone(tz);
        });
        return newTimes;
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
                <p className="text-sm text-muted-foreground">{times[zone.tz]?.date}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-mono tracking-wider font-bold">{times[zone.tz]?.time}</p>
                 <p className="text-sm text-muted-foreground">{times[zone.tz]?.offset}</p>
              </div>
            </div>
            {index < timezones.length - 1 && <Separator />}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
