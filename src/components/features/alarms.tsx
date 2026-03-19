"use client";
import { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PlusCircle, Trash2, BellRing, Volume2, BellOff } from "lucide-react";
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
    // Initialize audio with a standard alarm sound
    // Using a public Google actions sound for reliability
    audioRef.current = new Audio('https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg');
    audioRef.current.loop = true;

    const checkAlarms = setInterval(() => {
      const now = new Date();
      const currentHours = String(now.getHours()).padStart(2, '0');
      const currentMinutes = String(now.getMinutes()).padStart(2, '0');
      const currentTime = `${currentHours}:${currentMinutes}`;

      const activeAlarm = alarms.find(a => a.enabled && a.time === currentTime);
      
      if (activeAlarm && !ringingAlarm) {
        setRingingAlarm(activeAlarm);
        audioRef.current?.play().catch(() => {
          // Browsers may block autoplay until user interacts with the page
        });
        
        toast({
          title: "Alarm Ringing!",
          description: `${activeAlarm.label} (${activeAlarm.time})`,
        });
      }
    }, 1000);

    return () => {
      clearInterval(checkAlarms);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [alarms, ringingAlarm]);

  const stopAlarm = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    // Disable the alarm that just rang so it doesn't immediately re-trigger in the same minute
    if (ringingAlarm) {
      setAlarms(prev => prev.map(a => a.id === ringingAlarm.id ? { ...a, enabled: false } : a));
    }
    setRingingAlarm(null);
  };

  const addAlarm = () => {
    if (!newTime) return;
    const newAlarm: Alarm = {
      id: new Date().toISOString(),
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
        <Card className="bg-primary text-primary-foreground animate-pulse border-4 border-destructive">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-4">
              <BellRing className="h-10 w-10 animate-bounce" />
              <div>
                <CardTitle className="text-3xl">ALARM: {ringingAlarm.time}</CardTitle>
                <p className="text-lg opacity-90">{ringingAlarm.label}</p>
              </div>
            </div>
            <Button size="lg" variant="destructive" onClick={stopAlarm} className="text-xl px-8 h-16 shadow-lg">
              <BellOff className="mr-2 h-6 w-6" /> STOP
            </Button>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Volume2 className="h-5 w-5 text-primary" /> Alarms
          </CardTitle>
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
        </CardHeader>
        <CardContent>
          {alarms.length > 0 ? (
            <div className="space-y-4">
              {alarms.map(alarm => (
                <div key={alarm.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-transparent hover:border-primary/20 transition-all">
                  <div>
                    <p className={`text-3xl font-bold ${!alarm.enabled ? 'text-muted-foreground/50' : ''}`}>{alarm.time}</p>
                    <p className={`text-sm ${!alarm.enabled ? 'text-muted-foreground/50' : 'text-muted-foreground'}`}>{alarm.label}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Switch checked={alarm.enabled} onCheckedChange={() => toggleAlarm(alarm.id)} aria-label={`Toggle alarm for ${alarm.time}`}/>
                    <Button variant="ghost" size="icon" onClick={() => deleteAlarm(alarm.id)} aria-label={`Delete alarm for ${alarm.time}`}>
                      <Trash2 className="h-5 w-5 text-destructive/80" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg">No alarms set.</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}