import {
  Router,
  Ruler,
  Server,
  Radio,
  UserCheck,
  UserCog,
  Hash,
  Users,
  Binary,
  Layers,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import type { SubnetResult } from "@/lib/subnet";

interface ResultsGridProps {
  result: SubnetResult;
}

export function ResultsGrid({ result }: ResultsGridProps) {
  const items = [
    { label: "Subnet Mask", value: result.subnetMask, icon: Ruler, accent: "primary" as const },
    { label: "Block Size", value: String(result.blockSize), icon: Layers, accent: "accent" as const },
    { label: "Network Address", value: result.networkAddress, icon: Router, accent: "primary" as const },
    { label: "Broadcast Address", value: result.broadcastAddress, icon: Radio, accent: "primary" as const },
    { label: "First Host", value: result.firstHost, icon: UserCheck, accent: "success" as const },
    { label: "Last Host", value: result.lastHost, icon: UserCog, accent: "success" as const },
    { label: "Total Addresses", value: result.totalAddresses.toLocaleString(), icon: Hash, accent: "accent" as const },
    { label: "Usable Hosts", value: result.usableHosts.toLocaleString(), icon: Users, accent: "success" as const },
    { label: "Network Bits", value: `/${result.networkBits}`, icon: Server, accent: "primary" as const },
    { label: "Host Bits", value: String(result.hostBits), icon: Binary, accent: "host" as const },
  ];

  const accentClasses: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    success: "bg-success/10 text-success",
    host: "bg-host-bit/10 text-host-bit",
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => (
        <Card
          key={item.label}
          className="group flex items-center gap-3 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:shadow-primary/5 animate-fade-up"
          style={{ animationDelay: `${i * 40}ms` }}
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accentClasses[item.accent]}`}
          >
            <item.icon className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
            <p className="break-words font-mono text-base font-semibold leading-snug tracking-tight sm:text-lg">
              {item.value}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
