import { Lock, Unlock, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CLASS_REFERENCE, SPECIAL_RANGES } from "@/lib/ip-reference";

const classAccent: Record<string, "default" | "accent" | "success" | "secondary" | "destructive"> = {
  A: "default",
  B: "accent",
  C: "success",
  D: "secondary",
  E: "destructive",
};

export function ClassReferenceTable() {
  return (
    <div className="space-y-6">
      {CLASS_REFERENCE.map((entry) => (
        <Card key={entry.ipClass} className="animate-fade-up">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="text-base">Class {entry.ipClass}</CardTitle>
                <CardDescription>
                  First octet {entry.firstOctetRange[0]}–{entry.firstOctetRange[1]}
                </CardDescription>
              </div>
              <Badge variant={classAccent[entry.ipClass]}>
                {entry.defaultCidr !== null ? `/${entry.defaultCidr} default` : "No host allocation"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{entry.purpose}</p>

            {entry.defaultCidr !== null && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Default Mask</p>
                  <p className="font-mono text-sm font-semibold">{entry.defaultMask}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Hosts / Network</p>
                  <p className="font-mono text-sm font-semibold">{entry.hostsPerNetwork}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs font-medium text-muted-foreground">Total Networks</p>
                  <p className="font-mono text-sm font-semibold">{entry.totalNetworks}</p>
                </div>
              </div>
            )}

            {entry.privateRanges.length > 0 && (
              <div className="space-y-2 rounded-lg border border-border bg-secondary/40 p-3">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <Lock className="h-3.5 w-3.5" /> Private range{entry.privateRanges.length > 1 ? "s" : ""}
                </p>
                {entry.privateRanges.map((pr) => (
                  <div key={pr.cidr} className="text-sm">
                    <span className="font-mono font-medium">{pr.cidr}</span>{" "}
                    <span className="text-muted-foreground">({pr.range})</span>
                    <p className="text-xs text-muted-foreground">{pr.blocks}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-start gap-1.5 rounded-lg border border-border p-3 text-sm">
              <Unlock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <p className="text-muted-foreground">{entry.publicRangeNote}</p>
            </div>

            {entry.reservedNote && (
              <div className="flex items-start gap-1.5 rounded-lg border border-accent/30 bg-accent/5 p-3 text-sm">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                <p className="text-muted-foreground">{entry.reservedNote}</p>
              </div>
            )}
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Other Reserved &amp; Special-Use Ranges</CardTitle>
          <CardDescription>
            Ranges that cut across classes or don't fit the classful model at all.
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/60 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                <th className="px-4 py-2.5">Range</th>
                <th className="px-4 py-2.5">Name</th>
                <th className="px-4 py-2.5">Note</th>
              </tr>
            </thead>
            <tbody>
              {SPECIAL_RANGES.map((r) => (
                <tr key={r.cidr} className="border-b border-border/60 last:border-0">
                  <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs font-medium">{r.cidr}</td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-xs font-medium">{r.name}</td>
                  <td className="px-4 py-2.5 text-xs text-muted-foreground">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
