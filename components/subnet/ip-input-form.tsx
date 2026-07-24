"use client";

import * as React from "react";
import { Calculator, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

// Common presets shown in the dropdown, plus classful defaults (A=/8, B=/16, C=/24)
// so students can jump straight to a classful mask without typing it.
const CIDR_OPTIONS = [8, 16, 24, 25, 26, 27, 28, 29, 30];
const MANUAL_VALUE = "manual";

interface IpInputFormProps {
  ip: string;
  cidr: number;
  error: string | null;
  onIpChange: (ip: string) => void;
  onCidrChange: (cidr: number) => void;
  onCalculate: () => void;
}

export function IpInputForm({ ip, cidr, error, onIpChange, onCidrChange, onCalculate }: IpInputFormProps) {
  // Whether the CIDR field is in free-typing "manual" mode vs. the preset dropdown.
  // Starts in manual mode if the current cidr isn't one of the presets (e.g. restored state).
  const [isManual, setIsManual] = React.useState(!CIDR_OPTIONS.includes(cidr));
  // Local text buffer for the manual input, so the user can clear/retype without
  // the field snapping back to a number on every keystroke.
  const [manualText, setManualText] = React.useState(String(cidr));

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onCalculate();
  }

  function handleSelectChange(value: string) {
    if (value === MANUAL_VALUE) {
      setIsManual(true);
      setManualText(String(cidr));
      return;
    }
    setIsManual(false);
    onCidrChange(Number(value));
  }

  function handleManualChange(value: string) {
    setManualText(value);
    if (value.trim() === "") return;
    const n = Number(value);
    if (Number.isInteger(n) && n >= 0 && n <= 32) {
      onCidrChange(n);
    }
  }

  return (
    <Card className="animate-fade-up">
      <CardHeader>
        <CardTitle>IP Address &amp; CIDR</CardTitle>
        <CardDescription>
          Enter an IPv4 address and choose a subnet mask length — pick a preset or type any CIDR
          from /0 to /32 (handy for Class A, B, or C).
        </CardDescription>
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

          <div className="w-full space-y-1.5 sm:w-40">
            <Label htmlFor="cidr">CIDR</Label>
            {isManual ? (
              <div className="flex gap-1.5">
                <div className="relative flex-1">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    /
                  </span>
                  <Input
                    id="cidr"
                    inputMode="numeric"
                    autoFocus
                    placeholder="0-32"
                    className="pl-6"
                    value={manualText}
                    onChange={(e) => handleManualChange(e.target.value)}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="shrink-0"
                  title="Use preset dropdown instead"
                  onClick={() => setIsManual(false)}
                >
                  ▾
                </Button>
              </div>
            ) : (
              <Select id="cidr" value={cidr} onChange={(e) => handleSelectChange(e.target.value)}>
                {CIDR_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    /{c}
                    {c === 8 ? " (Class A)" : c === 16 ? " (Class B)" : c === 24 ? " (Class C)" : ""}
                  </option>
                ))}
                <option value={MANUAL_VALUE}>Custom / manual…</option>
              </Select>
            )}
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
