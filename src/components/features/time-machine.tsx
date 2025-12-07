"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { History, Lightbulb } from "lucide-react";

export function TimeMachine() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Time Machine</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg space-y-4">
          <History className="w-16 h-16 mx-auto text-primary/50" />
          <p className="text-xl font-bold">Welcome to the Time Machine!</p>
          <p className="text-base max-w-md mx-auto">
            This feature is your portal to the past and future. While it's still warming up, here are some of the adventures that await:
          </p>
          <ul className="list-disc list-inside text-left max-w-sm mx-auto text-sm space-y-1">
            <li>Explore what time it was in any city on a specific historical date.</li>
            <li>See a log of all your past alarms and timers.</li>
            <li>Travel to a future date to coordinate events across timezones.</li>
          </ul>
          <div className="flex items-center justify-center pt-4">
            <Lightbulb className="w-5 h-5 mr-2 text-amber-500"/>
            <p className="font-semibold">Have an idea for the Time Machine? Let me know!</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
