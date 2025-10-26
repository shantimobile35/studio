import { Clock } from "lucide-react";
import { ThemeSwitcher } from "./theme-switcher";

export function AppHeader() {
  return (
    <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-bold tracking-tight font-headline text-foreground">
              your clock
            </h1>
          </div>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
