import { SiteHeader } from "@/components/subnet/site-header";
import { SubnetCalculator } from "@/components/subnet/subnet-calculator";
import { PracticeQuestion } from "@/components/subnet/practice-question";

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="container max-w-3xl py-8 sm:py-12">
        <div className="mb-8 animate-fade-up">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Subnet an IPv4 address in seconds
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            Enter an address and a CIDR to get every subnetting value you need, plus a
            plain-language walkthrough of how each one was calculated.
          </p>
        </div>

        <SubnetCalculator />

        <div className="mt-10">
          <PracticeQuestion />
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          Built for CCNA students &amp; IT professionals. All calculations run locally in your
          browser — nothing is sent to a server.
        </footer>
      </main>
    </div>
  );
}
