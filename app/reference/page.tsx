import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/subnet/site-header";
import { ClassReferenceTable } from "@/components/subnet/class-reference-table";

export default function ReferencePage() {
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
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">IP Class Reference</h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
            Default masks, host counts, and the private/public/reserved ranges for Class A through E —
            plus the special-use ranges (loopback, link-local, CGNAT, multicast) that cut across them.
          </p>
        </div>

        <ClassReferenceTable />

        <footer className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          Built for CCNA students &amp; IT professionals. All calculations run locally in your
          browser — nothing is sent to a server.
        </footer>
      </main>
    </div>
  );
}
