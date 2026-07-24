import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/subnet/site-header";
import { AllSubnetsTable } from "@/components/subnet/all-subnets-table";
import { isValidIPv4, isValidCidr } from "@/lib/subnet";

interface SubnetsPageProps {
  searchParams: { ip?: string; cidr?: string };
}

export default function SubnetsPage({ searchParams }: SubnetsPageProps) {
  const ip = searchParams.ip?.trim() ?? "192.168.1.130";
  const cidr = Number(searchParams.cidr ?? 26);

  const valid = isValidIPv4(ip) && isValidCidr(cidr);

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="container max-w-3xl py-8 sm:py-12">
        <div className="mb-8 animate-fade-in">
          <Link
            href="/"
            className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to calculator
          </Link>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">All Subnets</h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            Every block for <span className="font-mono text-foreground">{ip}/{cidr}</span> — network
            address, first host, last host, and broadcast address for each one.
          </p>
        </div>

        {valid ? (
          <AllSubnetsTable ip={ip} cidr={cidr} />
        ) : (
          <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            That IP/CIDR combination isn't valid. Go back to the calculator and try again.
          </p>
        )}

        <footer className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          Built for CCNA students &amp; IT professionals. All calculations run locally in your
          browser — nothing is sent to a server.
        </footer>
      </main>
    </div>
  );
}
