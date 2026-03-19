
"use client";
import { useState, useEffect, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { PlusCircle, Trash2, BellRing, Volume2, BellOff, PlayCircle, Music, VolumeX } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

type Alarm = {
  id: string;
  time: string;
  label: string;
  enabled: boolean;
  tone: string;
};

const ALARM_TONES = [
  // Classic Alarms
  { name: 'Default Clock', url: 'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg' },
  { name: 'Loud Siren', url: 'https://actions.google.com/sounds/v1/emergency/siren_noise.ogg' },
  { name: 'Digital Watch', url: 'https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg' },
  { name: 'Classic Ring', url: 'https://actions.google.com/sounds/v1/alarms/mechanical_clock_ringing_short.ogg' },
  
  // Songs & Instrumental
  { name: 'Peaceful Flute (Song)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { name: 'Morning Raga (Instrumental)', url: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Raga_Bhairavi_Alap.ogg' },
  { name: 'Acoustic Guitar', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  
  // Bhajans & Spiritual
  { name: 'Gayatri Mantra', url: 'https://archive.org/download/GayatriMantra_201602/Gayatri%20Mantra.mp3' },
  { name: 'Krishna Bhajan (Govinda)', url: 'https://archive.org/download/GovindaHareKrishna/Govinda%20Hare%20Krishna.mp3' },
  { name: 'Om Chanting (Meditation)', url: 'https://archive.org/download/OmChanting/OmChanting.mp3' },
  { name: 'Temple Bells', url: 'https://actions.google.com/sounds/v1/foley/temple_bell_clapper.ogg' },

  // Other Tones
  { name: 'Short Beep', url: 'https://actions.google.com/sounds/v1/alarms/beep_short.ogg' },
  { name: 'Phone Ringing', url: 'https://actions.google.com/sounds/v1/office/phone_ringing.ogg' },
];

export function Alarms() {
  const [alarms, setAlarms] = useState<Alarm[]>([
    { id: '1', time: '07:00', label: 'Wake up', enabled: true, tone: ALARM_TONES[7].url },
    { id: '2', time: '09:00', label: 'Morning Meeting', enabled: false, tone: ALARM_TONES[2].url },
  ]);

  const [newTime, setNewTime] = useState("08:00");
  const [newLabel, setNewLabel] = useState("");
  const [newTone, setNewTone] = useState(ALARM_TONES[7].url);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [ringingAlarm, setRingingAlarm] = useState<Alarm | null>(null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio with maximum volume
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = 1.0;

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
          audioRef.current.src = activeAlarm.tone;
          audioRef.current.volume = 1.0; // Ensure max volume
          audioRef.current.play().catch((error) => {
            console.warn("Audio playback failed. User interaction might be required.", error);
            toast({
              variant: "destructive",
              title: "Alarm Triggered!",
              description: "The alarm is ringing, but sound was blocked. Click 'STOP' to unmute.",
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

  const testSound = (toneUrl?: string) => {
    const urlToTest = toneUrl || ALARM_TONES[0].url;
    if (audioRef.current) {
      audioRef.current.src = urlToTest;
      audioRef.current.volume = 1.0; // Test at full volume
      audioRef.current.play().then(() => {
        setTimeout(() => {
          if (audioRef.current && !ringingAlarm) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
        }, 3000);
        toast({
          title: "Volume Test",
          description: "Playing at 100% volume. This also allows alarms to play automatically.",
        });
      }).catch(() => {
        toast({
          variant: "destructive",
          title: "Audio Blocked",
          description: "Please click 'Test Volume' again or click anywhere to allow sound.",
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
      tone: newTone,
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

  const getToneName = (url: string) => {
    return ALARM_TONES.find(t => t.url === url)?.name || 'Unknown Tone';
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
                <p className="text-xl opacity-90">{ringingAlarm.label} - MAX VOLUME</p>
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
            <p className="text-sm text-muted-foreground">Wake-up to Songs, Bhajans, or Classic Tones at max volume.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => testSound()} title="Test volume and unblock audio">
              <Volume2 className="mr-2 h-4 w-4" /> Test Volume
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm"><PlusCircle className="mr-2 h-4 w-4" /> Add Alarm</Button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Add New Alarm</DialogTitle>
                  <DialogDescription>Alarms will ring at 100% device volume.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="time" className="text-right">Time</Label>
                    <Input id="time" type="time" value={newTime} onChange={(e) => setNewTime(e.target.value)} className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="label" className="text-right">Label</Label>
                    <Input id="label" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} placeholder="Morning Prayers" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="tone" className="text-right">Tone</Label>
                    <div className="col-span-3 flex gap-2">
                      <Select value={newTone} onValueChange={setNewTone}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select a tone" />
                        </SelectTrigger>
                        <SelectContent className="max-h-60 overflow-y-auto">
                          {ALARM_TONES.map((tone) => (
                            <SelectItem key={tone.url} value={tone.url}>
                              {tone.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Button variant="outline" size="icon" onClick={() => testSound(newTone)} title="Test selected tone">
                        <PlayCircle className="h-4 w-4" />
                      </Button>
                    </div>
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
                  <div className="flex flex-col">
                    <p className={`text-4xl font-bold font-mono ${!alarm.enabled ? 'text-muted-foreground/50' : ''}`}>{alarm.time}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className={`text-sm ${!alarm.enabled ? 'text-muted-foreground/50' : 'text-muted-foreground'}`}>{alarm.label}</p>
                      <span className="text-muted-foreground opacity-30">•</span>
                      <p className="text-[10px] flex items-center gap-1 text-muted-foreground uppercase font-medium">
                        <Music className="h-3 w-3" /> {getToneName(alarm.tone)}
                      </p>
                    </div>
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
              <VolumeX className="h-8 w-8 opacity-20" />
              <p>No alarms scheduled.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
