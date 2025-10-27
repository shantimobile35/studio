"use client";
import { Button } from "@/components/ui/button";
import { useUser } from "@/firebase/auth/use-user";
import { AppHeader } from "@/components/app-header";

export function Welcome() {
  const { login } = useUser();
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <AppHeader />
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Welcome to your clock</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Your personal time management and relaxation companion. Please sign
            in to continue.
          </p>
          <Button onClick={login} size="lg">
            Sign in with Google
          </Button>
        </div>
      </main>
    </div>
  );
}
