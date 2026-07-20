import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Stefan Brandl",
    text: "Sehr gute und schnelle Arbeit. Für uns immer erste Wahl.",
  },
  {
    name: "Sabine Teubner",
    text: "Super Arbeit, zuverlässig und immer nett. Sehr gute Ware. Für uns gibts am Ort nichts Besseres!",
  },
];

export function Bewertungen() {
  return (
    <section aria-label="Kundenbewertungen" className="bg-sand py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Kundenstimmen
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.05] text-ink sm:text-5xl">
              4,8 Sterne bei Google.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-5 w-5 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Bewertungen aus Google
            </span>
          </div>
        </div>

        {/* Pflichtangabe nach § 5b Abs. 3 UWG: Herkunft und Echtheit der Bewertungen */}
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Die hier gezeigten Bewertungen stammen aus unserem Google-Unternehmensprofil. Sie wurden
          unverändert übernommen. Google lässt Bewertungen ausschließlich von angemeldeten
          Nutzerkonten zu; eine darüber hinausgehende Prüfung, ob die Bewertenden unsere Leistungen
          tatsächlich in Anspruch genommen haben, führen wir nicht durch. Die Gesamtbewertung von
          4,8 Sternen ist der bei Google veröffentlichte Durchschnittswert.
        </p>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="relative flex flex-col gap-4 bg-background p-6 shadow-sm sm:p-8"
            >
              <Quote className="h-6 w-6 text-brand/40" />
              <p className="font-serif text-lg italic leading-snug text-ink">
                „{r.text}"
              </p>
              <div className="mt-auto flex items-center justify-between pt-4">
                <div>
                  <div className="text-sm font-semibold text-ink">{r.name}</div>
                  <div className="text-xs text-muted-foreground">Google-Bewertung</div>
                </div>
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
