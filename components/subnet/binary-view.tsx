import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { SubnetResult } from "@/lib/subnet";

interface BinaryViewProps {
  result: SubnetResult;
}

function BitRow({ label, binary, cidr, mono }: { label: string; binary: string; cidr: number; mono?: boolean }) {
  const octets = [binary.slice(0, 8), binary.slice(8, 16), binary.slice(16, 24), binary.slice(24, 32)];

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="flex flex-wrap gap-x-3 gap-y-1.5">
        {octets.map((octet, octetIdx) => (
          <div key={octetIdx} className="flex gap-[2px]">
            {octet.split("").map((bit, bitIdx) => {
              const globalIndex = octetIdx * 8 + bitIdx;
              const isNetworkBit = globalIndex < cidr;
              return (
                <span
                  key={bitIdx}
                  className={`bit-chip w-[22px] ${
                    isNetworkBit
                      ? "bg-net-bit/15 text-net-bit"
                      : "bg-host-bit/15 text-host-bit"
                  }`}
                >
                  {bit}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function BinaryView({ result }: BinaryViewProps) {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle>Binary View</CardTitle>
        <CardDescription>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-net-bit" /> Network bits
          </span>
          <span className="mx-2 text-border">•</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-host-bit" /> Host bits
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 overflow-x-auto scrollbar-thin">
        <BitRow label={`IP Address (${result.ip})`} binary={result.ipBinary} cidr={result.cidr} />
        <BitRow label={`Subnet Mask (${result.subnetMask})`} binary={result.maskBinary} cidr={result.cidr} />
      </CardContent>
    </Card>
  );
}
