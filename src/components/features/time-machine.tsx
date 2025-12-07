"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function TimeMachine() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Time Machine</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg">
          <p className="text-lg font-semibold">Under Construction</p>
          <p>What should the Time Machine do? Let me know!</p>
        </div>
      </CardContent>
    </Card>
  );
}
