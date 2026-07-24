"use client";

import * as React from "react";
import Link from "next/link";
import { Binary as BinaryIcon, Layers, ArrowRight } from "lucide-react";
import { IpInputForm } from "./ip-input-form";
import { ResultsGrid } from "./results-grid";
import { BinaryView } from "./binary-view";
import { HowWeCalculated } from "./how-we-calculated";
import { IpClassCard } from "./ip-class-card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import {
  calculateSubnet,
  buildExplanation,
  classifyIP,
  isValidIPv4,
  isValidCidr,
  type SubnetResult,
  type CalcExplanation,
  type IPClassInfo,
} from "@/lib/subnet";

export function SubnetCalculator() {
  const [ip, setIp] = React.useState("192.168.1.130");
  const [cidr, setCidr] = React.useState(26);
  const [error, setError] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<SubnetResult | null>(null);
  const [explanation, setExplanation] = React.useState<CalcExplanation | null>(null);
  const [classInfo, setClassInfo] = React.useState<IPClassInfo | null>(null);
  const [showBinary, setShowBinary] = React.useState(false);

  function handleCalculate() {
    const trimmedIp = ip.trim();

    if (!isValidIPv4(trimmedIp)) {
      setError("Enter a valid IPv4 address, e.g. 192.168.1.130");
      setResult(null);
      return;
    }
    if (!isValidCidr(cidr)) {
      setError("Choose a valid CIDR between /0 and /32.");
      setResult(null);
      return;
    }

    setError(null);
    const calculated = calculateSubnet(trimmedIp, cidr);
    setResult(calculated);
    setExplanation(buildExplanation(trimmedIp, cidr, calculated));
    setClassInfo(classifyIP(trimmedIp));
  }

  return (
    <div className="space-y-6">
      <IpInputForm
        ip={ip}
        cidr={cidr}
        error={error}
        onIpChange={setIp}
        onCidrChange={setCidr}
        onCalculate={handleCalculate}
      />

      {result && explanation && classInfo && (
        <>
          <IpClassCard classInfo={classInfo} />

          <ResultsGrid result={result} />

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent/5 px-5 py-4 shadow-sm animate-fade-in">
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-accent" />
              <p className="text-sm">
                See every subnet in this network, not just this one block.
              </p>
            </div>
            <Link
              href={`/subnets?ip=${encodeURIComponent(result.ip)}&cidr=${result.cidr}`}
              className={buttonVariants({ variant: "accent", size: "sm" })}
            >
              View All Subnets
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4 shadow-sm animate-fade-in">
            <div className="flex items-center gap-2.5">
              <BinaryIcon className="h-4 w-4 text-primary" />
              <Label htmlFor="binary-toggle" className="cursor-pointer">
                Show Binary View
              </Label>
            </div>
            <Switch id="binary-toggle" checked={showBinary} onCheckedChange={setShowBinary} />
          </div>

          {showBinary && <BinaryView result={result} />}

          <HowWeCalculated explanation={explanation} />
        </>
      )}
    </div>
  );
}
