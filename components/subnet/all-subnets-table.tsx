"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSubnetPage, MAX_LISTABLE_SUBNETS } from "@/lib/subnet";

interface AllSubnetsTableProps {
  ip: string;
  cidr: number;
}

const PAGE_SIZE = 20;

export function AllSubnetsTable({ ip, cidr }: AllSubnetsTableProps) {
  const [page, setPage] = React.useState(0);

  React.useEffect(() => {
    setPage(0);
  }, [ip, cidr]);

  const { rows, info } = React.useMemo(() => getSubnetPage(ip, cidr, page, PAGE_SIZE), [ip, cidr, page]);

  const cappedTotal = Math.min(info.totalSubnets, MAX_LISTABLE_SUBNETS);
  const totalPages = Math.max(1, Math.ceil(cappedTotal / PAGE_SIZE));
  const truncated = info.totalSubnets > MAX_LISTABLE_SUBNETS;

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Layers className="h-4.5 w-4.5" />
          </span>
          <div>
            <p className="text-sm font-semibold">
              Every /{cidr} subnet inside {info.majorNetwork}
            </p>
            <p className="text-xs text-muted-foreground">
              {info.totalSubnets.toLocaleString()} subnet{info.totalSubnets === 1 ? "" : "s"} total &middot;{" "}
              {info.usableHostsPerSubnet.toLocaleString()} usable host
              {info.usableHostsPerSubnet === 1 ? "" : "s"} each &middot; mask {info.subnetMask}
            </p>
          </div>
        </div>
        <Badge variant="outline" className="font-mono">
          Block size {info.blockSize}
        </Badge>
      </Card>

      {truncated && (
        <p className="rounded-lg border border-accent/30 bg-accent/5 px-4 py-3 text-xs text-muted-foreground">
          That's a lot of subnets — showing the first {MAX_LISTABLE_SUBNETS.toLocaleString()} only. Pick a
          shorter prefix (a smaller /{cidr}) to see the full range in one place.
        </p>
      )}

      <Card className="overflow-x-auto p-0">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-secondary/60 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Network Address</th>
              <th className="px-4 py-3">First Host</th>
              <th className="px-4 py-3">Last Host</th>
              <th className="px-4 py-3">Broadcast Address</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.index} className="border-b border-border/60 last:border-0 hover:bg-secondary/40">
                <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{row.index + 1}</td>
                <td className="px-4 py-2.5 font-mono font-medium">{row.networkAddress}</td>
                <td className="px-4 py-2.5 font-mono text-success">{row.firstHost}</td>
                <td className="px-4 py-2.5 font-mono text-success">{row.lastHost}</td>
                <td className="px-4 py-2.5 font-mono text-primary">{row.broadcastAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            Page {page + 1} of {totalPages}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
