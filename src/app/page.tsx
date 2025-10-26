import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Globe, AlarmClock, Timer, Stopwatch, Bed } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { WorldClock } from "@/components/features/world-clock"
import { Alarms } from "@/components/features/alarms"
import { TimerFeature } from "@/components/features/timer"
import { StopwatchFeature } from "@/components/features/stopwatch"
import { SleepSounds } from "@/components/features/sleep-sounds"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <AppHeader />
      <main className="flex-1 w-full max-w-4xl px-4 py-8 mx-auto sm:px-6 lg:px-8">
        <Tabs defaultValue="world-clock" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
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
              <Stopwatch className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Stopwatch</span>
            </TabsTrigger>
            <TabsTrigger value="sleep-sounds">
              <Bed className="w-4 h-4 mr-1 sm:mr-2" />
              <span className="hidden sm:inline">Sleep</span>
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
          <TabsContent value="sleep-sounds" className="pt-6">
            <SleepSounds />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
