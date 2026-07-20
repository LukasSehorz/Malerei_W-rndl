import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section aria-label="Jetzt anfragen" className="bg-brand text-brand-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 sm:py-12 md:flex-row md:items-center md:py-14 lg:px-8">
        <div>
          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            Bereit für frische Farbe?
          </h2>
          <p className="mt-2 text-brand-foreground/80">
            Wir melden uns zeitnah mit einem fairen Angebot.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto">
          <Button
            asChild
            size="lg"
            className="rounded-full bg-background px-8 text-base text-ink hover:bg-background/90"
          >
            <a href="#kontakt">Jetzt Angebot anfragen</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full border-2 border-brand-foreground/40 bg-transparent px-8 text-base text-brand-foreground hover:bg-brand-foreground/10 hover:text-brand-foreground"
          >
            <a href="tel:08084432" className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> 08084 432
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
