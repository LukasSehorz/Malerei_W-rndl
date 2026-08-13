import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

/** Rahmen für alle Rechtstexte – einheitliche Typografie, mobil wie am Desktop lesbar. */
export function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro?: string;
  updated?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-20 lg:py-24">
        <h1 className="font-serif text-3xl font-bold leading-tight text-ink sm:text-4xl">
          {title}
        </h1>
        {intro && <p className="mt-4 text-muted-foreground">{intro}</p>}
        <div className="mt-10 space-y-10">{children}</div>
        {updated && (
          <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
            Stand: {updated}
          </p>
        )}
        <Link
          to="/"
          className="mt-8 inline-flex py-2 text-sm font-medium text-brand hover:underline"
        >
          ← Zurück zur Startseite
        </Link>
      </main>
      <Footer />
    </div>
  );
}

/** Abschnitt mit Überschrift. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-xl font-semibold text-ink sm:text-2xl">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground [&_a]:text-brand [&_a]:underline [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[0.85em] [&_code]:text-foreground [&_strong]:font-semibold [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}

/**
 * Noch fehlende Angabe. Bewusst auffällig gestaltet, damit nichts
 * versehentlich unausgefüllt online geht.
 */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-yellow-200 px-1.5 py-0.5 font-medium text-yellow-950">
      [ergänzen: {children}]
    </mark>
  );
}
