import { ThemeSwitcher } from "./theme-switcher";
import { UserNav } from "@/components/user-nav";
import { useAuth } from "@/firebase";

const AppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6 text-primary"
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
    <path d="m12 6 4 6-4 6"></path>
  </svg>
);

export function AppHeader({ children }: { children?: React.ReactNode }) {
  const auth = useAuth();
  return (
    <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <AppIcon />
            <h1 className="text-2xl font-bold tracking-tight font-headline text-foreground">
              your clock
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            {auth && <UserNav />}
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
