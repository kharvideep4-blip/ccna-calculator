import { Network } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm shadow-primary/30">
            <Network className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight sm:text-base">
              CCNA Subnet Calculator
            </p>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Learn subnetting, step by step
            </p>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
