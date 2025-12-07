"use client";

import { useState, useEffect } from "react";
import { Sun, Moon, Palette, Sparkles, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";

const themes = ["light", "dark", "rgb", "space", "digital"];

export function ThemeSwitcher() {
  const [theme, setTheme] = useState("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme && themes.includes(savedTheme)) {
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      if (prefersDark) {
        setTheme("dark");
      }
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      document.documentElement.classList.remove("dark", "rgb-theme", "space-theme", "digital-theme");
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else if (theme === "rgb") {
        document.documentElement.classList.add("rgb-theme");
      } else if (theme === "space") {
        document.documentElement.classList.add("space-theme");
      } else if (theme === "digital") {
        document.documentElement.classList.add("digital-theme");
      }
      localStorage.setItem("theme", theme);
    }
  }, [theme, mounted]);

  const toggleTheme = () => {
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  if (!mounted) {
    return <Button variant="ghost" size="icon" disabled className="h-9 w-9" />;
  }

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-9 w-9">
      {theme === "light" && <Sun className="h-5 w-5" />}
      {theme === "dark" && <Moon className="h-5 w-5" />}
      {theme === "rgb" && <Palette className="h-5 w-5" />}
      {theme === "space" && <Sparkles className="h-5 w-5" />}
      {theme === "digital" && <Terminal className="h-5 w-5" />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
