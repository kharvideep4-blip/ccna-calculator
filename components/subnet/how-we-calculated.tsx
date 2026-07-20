import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { CalcExplanation } from "@/lib/subnet";

interface HowWeCalculatedProps {
  explanation: CalcExplanation;
}

export function HowWeCalculated({ explanation }: HowWeCalculatedProps) {
  return (
    <Card className="animate-fade-in">
      <CardHeader>
        <CardTitle>How We Calculated This</CardTitle>
        <CardDescription>
          The classic CCNA &ldquo;magic number&rdquo; method — follow it once and you can do it by hand.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="space-y-0">
          {explanation.steps.map((step, i) => (
            <li key={step.step}>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {step.step}
                  </span>
                  {i < explanation.steps.length - 1 && (
                    <span className="my-1 h-full w-px flex-1 bg-border" />
                  )}
                </div>
                <div className="w-full pb-6">
                  <p className="text-sm font-semibold">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.explanation}
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-secondary px-3.5 py-2.5 font-mono text-sm text-secondary-foreground">
                    {step.detail}
                  </pre>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
