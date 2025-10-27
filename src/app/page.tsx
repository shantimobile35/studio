"use client";

import { useUser } from "@/firebase/auth/use-user";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Globe, AlarmClock, Timer, LogOut } from "lucide-react";
import { AppHeader } from "@/components/app-header";
import { WorldClock } from "@/components/features/world-clock";
import { Alarms } from "@/components/features/alarms";
import { TimerFeature } from "@/components/features/timer";
import { StopwatchFeature } from "@/components/features/stopwatch";
import { Button } from "@/components/ui/button";
import { getAuth, signOut } from "firebase/auth";

export default function Home() {
  const { user, isLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  const handleSignOut = () => {
    const auth = getAuth();
    signOut(auth);
  };

  if (isLoading || !user) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-foreground items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <AppHeader>
        <Button onClick={handleSignOut} variant="ghost" size="icon">
          <LogOut className="h-5 w-5" />
          <span className="sr-only">Sign out</span>
        </Button>
      </AppHeader>
      <main className="flex-1 w-full max-w-4xl px-4 py-8 mx-auto sm:px-6 lg:px-8">
        <Tabs defaultValue="world-clock" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="world-clock">
              <Globe className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">World Clock</span>
            </TabsTrigger>
            <TabsTrigger value="alarms">
              <AlarmClock className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Alarms</span>
            </TabsTrigger>
            <TabsTrigger value="timer">
              <Timer className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Timer</span>
            </TabsTrigger>
            <TabsTrigger value="stopwatch">
              <Timer className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Stopwatch</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="world-clock" className="pt-6">
            <WorldClock />
          </TabsContent>
          <TabsContent value="alarms" className="pt-6">
            <Alarms />
          </TabsContent>
          <TabsContent value="timer" className="pt-6">
            <TimerFeature />
          </TabsContent>
          <TabsContent value="stopwatch" className="pt-6">
            <StopwatchFeature />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
