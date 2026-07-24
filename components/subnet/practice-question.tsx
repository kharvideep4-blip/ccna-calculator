"use client";

import * as React from "react";
import { Dices, CheckCircle2, XCircle, RefreshCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import {
  generatePracticeQuestion,
  calculateSubnet,
  type SubnetResult,
  type PracticeClass,
} from "@/lib/subnet";

type FieldKey = "networkAddress" | "broadcastAddress" | "firstHost" | "lastHost";

const FIELDS: { key: FieldKey; label: string }[] = [
  { key: "networkAddress", label: "Network Address" },
  { key: "broadcastAddress", label: "Broadcast Address" },
  { key: "firstHost", label: "First Host" },
  { key: "lastHost", label: "Last Host" },
];

const emptyAnswers: Record<FieldKey, string> = {
  networkAddress: "",
  broadcastAddress: "",
  firstHost: "",
  lastHost: "",
};

export function PracticeQuestion() {
  const [question, setQuestion] = React.useState<{ ip: string; cidr: number } | null>(null);
  const [answers, setAnswers] = React.useState<Record<FieldKey, string>>(emptyAnswers);
  const [checked, setChecked] = React.useState(false);
  const [correctResult, setCorrectResult] = React.useState<SubnetResult | null>(null);
  const [practiceClass, setPracticeClass] = React.useState<PracticeClass>("random");

  function newQuestion() {
    const q = generatePracticeQuestion(practiceClass);
    setQuestion(q);
    setCorrectResult(calculateSubnet(q.ip, q.cidr));
    setAnswers(emptyAnswers);
    setChecked(false);
  }

  function checkAnswer() {
    setChecked(true);
  }

  function isCorrect(key: FieldKey) {
    if (!correctResult) return false;
    return answers[key].trim() === correctResult[key];
  }

  const allCorrect = checked && correctResult && FIELDS.every((f) => isCorrect(f.key));

  return (
    <Card className="animate-fade-in border-accent/30">
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle>Practice Question</CardTitle>
            <CardDescription>Test yourself — get a random IP and work out the rest.</CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2">
              <Label htmlFor="practice-class" className="text-xs text-muted-foreground">
                IP Class
              </Label>
              <Select
                id="practice-class"
                className="h-9 w-auto min-w-[7.5rem] pr-8 text-xs"
                value={practiceClass}
                onChange={(e) => setPracticeClass(e.target.value as PracticeClass)}
              >
                <option value="random">Mixed (A/B/C)</option>
                <option value="A">Class A</option>
                <option value="B">Class B</option>
                <option value="C">Class C</option>
              </Select>
            </div>
            <Button variant="accent" onClick={newQuestion}>
              <Dices className="h-4 w-4" />
              {question ? "New Question" : "Generate Question"}
            </Button>
          </div>
        </div>
      </CardHeader>

      {question && correctResult && (
        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 rounded-lg bg-secondary px-4 py-3">
            <span className="text-sm text-muted-foreground">Given:</span>
            <Badge variant="outline" className="font-mono text-sm">
              {question.ip}
            </Badge>
            <Badge className="font-mono text-sm">/{question.cidr}</Badge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FIELDS.map((field) => {
              const showFeedback = checked;
              const correct = showFeedback && isCorrect(field.key);
              const wrong = showFeedback && !isCorrect(field.key);
              return (
                <div key={field.key} className="space-y-1.5">
                  <Label htmlFor={field.key}>{field.label}</Label>
                  <div className="relative">
                    <Input
                      id={field.key}
                      placeholder="0.0.0.0"
                      value={answers[field.key]}
                      onChange={(e) =>
                        setAnswers((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      className={
                        correct
                          ? "border-success pr-9 focus-visible:ring-success"
                          : wrong
                          ? "border-destructive pr-9 focus-visible:ring-destructive"
                          : ""
                      }
                    />
                    {correct && (
                      <CheckCircle2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-success" />
                    )}
                    {wrong && (
                      <XCircle className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-destructive" />
                    )}
                  </div>
                  {wrong && (
                    <p className="text-xs text-destructive">
                      Correct answer: <span className="font-mono">{correctResult[field.key]}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={checkAnswer}>Check Answer</Button>
            <Button variant="ghost" onClick={newQuestion}>
              <RefreshCcw className="h-4 w-4" />
              Try Another
            </Button>
            {checked && (
              <span
                className={`inline-flex items-center gap-1.5 text-sm font-semibold animate-fade-in ${
                  allCorrect ? "text-success" : "text-destructive"
                }`}
              >
                {allCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                {allCorrect ? "All correct — nice work!" : "Not quite — check the answers above."}
              </span>
            )}
          </div>

          {checked && (
            <div className="rounded-lg border border-border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground animate-fade-in">
              With <span className="font-mono text-foreground">{question.ip}/{question.cidr}</span>, the
              subnet mask is <span className="font-mono text-foreground">{correctResult.subnetMask}</span>,
              giving a block size of{" "}
              <span className="font-mono text-foreground">{correctResult.blockSize}</span>. That places the
              address in the network{" "}
              <span className="font-mono text-foreground">{correctResult.networkAddress}</span> through{" "}
              <span className="font-mono text-foreground">{correctResult.broadcastAddress}</span>, so hosts
              range from <span className="font-mono text-foreground">{correctResult.firstHost}</span> to{" "}
              <span className="font-mono text-foreground">{correctResult.lastHost}</span>.
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
