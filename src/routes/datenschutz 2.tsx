import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/datenschutz 2")({
  head: () => ({
    meta: [
      { title: "Datenschutz – Malerei Peter Wörndle" },
      { name: "description", content: "Datenschutzerklärung der Malerei Peter Wörndle." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-24">
        <h1 className="font-serif text-4xl font-bold text-ink">Datenschutz</h1>
        <p className="mt-6 text-sm text-muted-foreground">
          Die vollständige Datenschutzerklärung folgt in Kürze. Ihre über das Kontaktformular
          übermittelten Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet
          und nicht an Dritte weitergegeben.
        </p>
        <Link to="/" className="mt-10 inline-flex text-sm font-medium text-brand hover:underline">
          ← Zurück zur Startseite
        </Link>
      </main>
      <Footer />
    </div>
  );
}
