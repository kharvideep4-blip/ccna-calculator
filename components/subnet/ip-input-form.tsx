"use client";

import * as React from "react";
import { Calculator, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const CIDR_OPTIONS = Array.from({ length: 33 }, (_, i) => i); // /0 through /32
const CIDR_LABEL_HINT: Record<number, string> = {
  8: " (Class A default)",
  16: " (Class B default)",
  24: " (Class C default)",
};

interface IpInputFormProps {
  ip: string;
  cidr: number;
  error: string | null;
  onIpChange: (ip: string) => void;
  onCidrChange: (cidr: number) => void;
  onCalculate: () => void;
}

export function IpInputForm({ ip, cidr, error, onIpChange, onCidrChange, onCalculate }: IpInputFormProps) {
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onCalculate();
  }

  return (
    <Card className="animate-fade-up">
      <CardHeader>
        <CardTitle>IP Address &amp; CIDR</CardTitle>
        <CardDescription>Enter an IPv4 address and choose a subnet mask length.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="ip-address">IPv4 Address</Label>
            <Input
              id="ip-address"
              inputMode="numeric"
              placeholder="192.168.1.130"
              value={ip}
              onChange={(e) => onIpChange(e.target.value)}
            />
          </div>
          <div className="w-full space-y-1.5 sm:w-56">
            <Label htmlFor="cidr">CIDR</Label>
            <Select id="cidr" value={cidr} onChange={(e) => onCidrChange(Number(e.target.value))}>
              {CIDR_OPTIONS.map((c) => (
                <option key={c} value={c}>
                  /{c}
                  {CIDR_LABEL_HINT[c] ?? ""}
                </option>
              ))}
            </Select>
          </div>
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Calculator className="h-4 w-4" />
            Calculate
          </Button>
        </form>

        {error && (
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive animate-fade-in">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
