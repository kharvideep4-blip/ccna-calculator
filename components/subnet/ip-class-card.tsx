import { Network, Lock, Unlock, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { IPClassInfo } from "@/lib/subnet";

interface IpClassCardProps {
  classInfo: IPClassInfo;
}

const classAccent: Record<string, { badge: "default" | "accent" | "success" | "secondary" | "destructive"; ring: string }> = {
  A: { badge: "default", ring: "border-l-primary" },
  B: { badge: "accent", ring: "border-l-accent" },
  C: { badge: "success", ring: "border-l-success" },
  D: { badge: "secondary", ring: "border-l-muted-foreground" },
  E: { badge: "destructive", ring: "border-l-destructive" },
};

export function IpClassCard({ classInfo }: IpClassCardProps) {
  const {
    ipClass,
    firstOctetRange,
    defaultMask,
    defaultCidr,
    networkBitsClassful,
    hostBitsClassful,
    purpose,
    isPrivate,
    isLoopback,
    isLinkLocal,
    privateRange,
  } = classInfo;

  const accent = classAccent[ipClass];

  return (
    <Card className={`border-l-4 ${accent.ring} animate-fade-up`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Network className="h-4 w-4 text-muted-foreground" />
            <CardTitle className="text-base">Classful Addressing</CardTitle>
          </div>
          <Badge variant={accent.badge} className="text-sm">
            Class {ipClass}
          </Badge>
        </div>
        <CardDescription>
          First octet {firstOctetRange[0]}–{firstOctetRange[1]}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">{purpose}</p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Default Mask</p>
            <p className="font-mono text-sm font-semibold">{defaultMask ?? "N/A"}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Default CIDR</p>
            <p className="font-mono text-sm font-semibold">{defaultCidr !== null ? `/${defaultCidr}` : "N/A"}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Network Bits</p>
            <p className="font-mono text-sm font-semibold">{networkBitsClassful ?? "N/A"}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Host Bits</p>
            <p className="font-mono text-sm font-semibold">{hostBitsClassful ?? "N/A"}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {isPrivate ? (
            <Badge variant="secondary" className="gap-1">
              <Lock className="h-3 w-3" /> Private ({privateRange})
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1">
              <Unlock className="h-3 w-3" /> Public
            </Badge>
          )}
          {isLoopback && (
            <Badge variant="outline" className="gap-1">
              <Info className="h-3 w-3" /> Loopback
            </Badge>
          )}
          {isLinkLocal && (
            <Badge variant="outline" className="gap-1">
              <Info className="h-3 w-3" /> Link-local (APIPA)
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
