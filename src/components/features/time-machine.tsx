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
        <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg space-y-6">
          <History className="w-16 h-16 mx-auto text-primary/50" />
          <div>
            <p className="text-xl font-bold">Welcome to the Time Machine!</p>
            <p className="text-base max-w-md mx-auto mt-2">
              This feature is your portal to the past and future. While it's still warming up, here are some of the adventures that await:
            </p>
          </div>

          <div className="text-left max-w-lg mx-auto space-y-4">
            <div>
              <p className="font-semibold text-foreground">See the Past</p>
              <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                <li><span className="font-semibold">Event Planning:</span> "What time was it in Tokyo when the 1964 Olympics opening ceremony began in local time?"</li>
                <li><span className="font-semibold">History Buffs:</span> "Show me the local time in London during the signing of the Magna Carta in 1215."</li>
                <li><span className="font-semibold">Personal History:</span> "View a log of all the alarms you set last month."</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-foreground">Coordinate the Future</p>
              <ul className="list-disc list-inside text-sm space-y-1 mt-1">
                <li><span className="font-semibold">Global Meetings:</span> "Find the best time for a meeting next Tuesday between colleagues in Paris, New York, and Sydney."</li>
                <li><span className="font-semibold">Travel Plans:</span> "If I land in Rome at 3:00 PM next Friday, what time will it be for my family back in Chicago?"</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-center pt-4">
            <Lightbulb className="w-5 h-5 mr-2 text-amber-500"/>
            <p className="font-semibold">Have an idea for the Time Machine? Let me know!</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
