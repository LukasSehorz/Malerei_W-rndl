import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/kontakt")({
  head: () => ({
    meta: [
      { title: "Kontakt – Malerei Peter Wörndle" },
      { name: "description", content: "Malerei Peter Wörndle in Taufkirchen (Vils) – Telefon 08084 432." },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="font-serif text-4xl font-bold text-ink">Kontakt</h1>
        <p className="mt-4 text-muted-foreground">
          Nutzen Sie bitte unser Kontaktformular auf der Startseite oder rufen Sie uns direkt an
          unter <a href="tel:08084432" className="font-semibold text-brand">08084 432</a>.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-brand px-6 py-2.5 text-sm font-medium text-brand-foreground hover:bg-brand/90"
        >
          Zurück zur Startseite
        </Link>
      </main>
      <Footer />
    </div>
  );
}
