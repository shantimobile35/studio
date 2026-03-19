
"use client";
import { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PlusCircle, Trash2, BellRing, Volume2, BellOff, PlayCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

type Alarm = {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
};

export function Alarms() {
  const [alarms, setAlarms] = useState<Alarm[]>([
    { id: '1', time: '07:00', label: 'Wake up', enabled: true },
    { id: '2', time: '09:00', label: 'Morning Meeting', enabled: false },
  ]);

  const [newTime, setNewTime] = useState("08:00");
  const [newLabel, setNewLabel] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [ringingAlarm, setRingingAlarm] = useState<Alarm | null>(null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio('https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg');
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const checkAlarms = setInterval(() => {
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const currentTime = `${currentHours}:${currentMinutes}`;

      // Find an alarm that matches the current time and is enabled
      const activeAlarm = alarms.find(a => a.enabled && a.time === currentTime);
      
      if (activeAlarm && !ringingAlarm) {
        setRingingAlarm(activeAlarm);
        if (audioRef.current) {
          audioRef.current.play().catch((error) => {
            console.warn("Audio playback failed. User interaction might be required.", error);
            toast({
              variant: "destructive",
              title: "Alarm Triggered!",
              description: "The alarm is ringing, but sound was blocked. Click 'STOP' or interact with the page.",
            });
          });
        }
        
        toast({
          title: "Alarm Ringing!",
          description: `${activeAlarm.label} (${activeAlarm.time})`,
        });
      }
    }, 1000);

    return () => clearInterval(checkAlarms);
  }, [alarms, ringingAlarm]);

  const stopAlarm = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    
    if (ringingAlarm) {
      // Disable the alarm that just rang
      setAlarms(prev => prev.map(a => a.id === ringingAlarm.id ? { ...a, enabled: false } : a));
    }
    setRingingAlarm(null);
  };

  const testSound = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setTimeout(() => {
          if (audioRef.current && !ringingAlarm) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
        }, 2000);
        toast({
          title: "Audio Working",
          description: "Sound test successful! Audio playback is now enabled.",
        });
      }).catch(() => {
        toast({
          variant: "destructive",
          title: "Audio Blocked",
          description: "Please interact with the page first (click anywhere) to allow sound.",
        });
      });
    }
  };

  const addAlarm = () => {
    if (!newTime) return;
    const newAlarm: Alarm = {
      id: Math.random().toString(36).substr(2, 9),
      time: newTime,
      label: newLabel || "Alarm",
      enabled: true,
    };
    setAlarms([...alarms, newAlarm].sort((a,b) => a.time.localeCompare(b.time)));
    setNewLabel("");
    setIsDialogOpen(false);
  };
  
  const toggleAlarm = (id: string) => {
    setAlarms(alarms.map(alarm => alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm));
  };
  
  const deleteAlarm = (id: string) => {
    setAlarms(alarms.filter(alarm => alarm.id !== id));
  };

  return (
    <div className="space-y-6">
      {ringingAlarm && (
        <Card className="bg-primary text-primary-foreground animate-pulse border-4 border-destructive shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
              <BellRing className="h-12 w-12 animate-bounce" />
              <div>
                <CardTitle className="text-4xl">ALARM: {ringingAlarm.time}</CardTitle>
                <p className="text-xl opacity-90">{ringingAlarm.label}</p>
              </div>
            </div>
            <Button size="lg" variant="destructive" onClick={stopAlarm} className="text-xl px-10 h-20 shadow-xl hover:scale-105 transition-transform">
              <BellOff className="mr-2 h-8 w-8" /> STOP
            </Button>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle className="flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-primary" /> Alarms
            </CardTitle>
            <p className="text-sm text-muted-foreground">Set your wake-up calls.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={testSound} title="Test your speakers">
              <PlayCircle className="mr-2 h-4 w-4" /> Test Sound
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm"><PlusCircle className="mr-2 h-4 w-4" /> Add Alarm</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Alarm</DialogTitle>
                  <DialogDescription>Set the time and a label for your new alarm.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="time" className="text-right">Time</Label>
                    <Input id="time" type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="label" className="text-right">Label</Label>
                    <Input id="label" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Alarm" className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                    <Button type="submit" onClick={addAlarm}>Save Alarm</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {alarms.length > 0 ? (
            <div className="space-y-4">
              {alarms.map(alarm => (
                <div key={alarm.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all ${alarm.enabled ? 'bg-card shadow-sm border-primary/20' : 'bg-muted/30 border-transparent opacity-60'}`}>
                  <div>
                    <p className={`text-4xl font-bold font-mono ${!alarm.enabled ? 'text-muted-foreground/50' : ''}`}>{alarm.time}</p>
                    <p className={`text-sm mt-1 ${!alarm.enabled ? 'text-muted-foreground/50' : 'text-muted-foreground'}`}>{alarm.label}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col items-center gap-1">
                      <Label htmlFor={`toggle-${alarm.id}`} className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {alarm.enabled ? 'ON' : 'OFF'}
                      </Label>
                      <Switch id={`toggle-${alarm.id}`} checked={alarm.enabled} onCheckedChange={() => toggleAlarm(alarm.id)} />
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => deleteAlarm(alarm.id)} className="h-10 w-10 text-destructive/70 hover:text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-6 w-6" />
                      <span className="sr-only">Delete alarm for {alarm.time}</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-xl flex flex-col items-center gap-2">
              <BellRing className="h-8 w-8 opacity-20" />
              <p>No alarms scheduled.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
