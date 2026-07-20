import { CheckCircle2, Sparkles, Euro, Users } from "lucide-react";

const trust = [
  { icon: CheckCircle2, title: "Zuverlässig & pünktlich", text: "Termine werden eingehalten – zugesagt ist zugesagt." },
  { icon: Sparkles, title: "Saubere Arbeit", text: "Sorgfältig abgedeckt, ordentlich hinterlassen." },
  { icon: Euro, title: "Faire Preise", text: "Transparente Angebote ohne versteckte Kosten." },
  { icon: Users, title: "Erfahrenes Team", text: "Ausgebildete Handwerker mit langjähriger Erfahrung." },
];

export function UeberUns() {
  return (
    <section id="ueber-uns" className="scroll-mt-20 bg-background py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Über uns
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Ein Handwerks­betrieb, auf den Sie sich verlassen können.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Die Malerei Peter Wörndle steht in Taufkirchen (Vils) und Umgebung für
              hochwertige Malerarbeiten mit Handschlagqualität. Wir arbeiten für
              Privatkunden genauso wie für Gewerbekunden – ehrlich, sauber und mit
              Blick fürs Detail.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Als Familienbetrieb kennen wir die Region und ihre Menschen. Bei uns
              sprechen Sie mit dem, der auch die Arbeit macht.
            </p>

            <figure className="mt-8 border-l-4 border-brand bg-sand p-5 sm:mt-10 sm:p-6">
              <blockquote className="font-serif text-lg italic leading-snug text-ink sm:text-xl">
                „Handschlag zählt. Wer bei uns anruft, bekommt einen ehrlichen
                Termin und eine ehrliche Antwort."
              </blockquote>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                – Peter Wörndle, Inhaber
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
              {trust.map(({ icon: Icon, title, text }) => (
                <div key={title} className="border-t border-border pt-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-serif text-lg font-semibold text-ink">
                    {title}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
