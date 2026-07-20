import { MapPin, Phone, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
// PLATZHALTER – austauschbar: ruhige Detailaufnahme einer bayerischen Hausfassade
import fassadeImg from "@/assets/fassade-detail.jpg";

export function Kontakt() {
  return (
    <section id="kontakt" className="scroll-mt-20 bg-background py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            Kontakt
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.05] text-ink sm:text-5xl">
            Jetzt unverbindlich anfragen.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Rufen Sie uns einfach an oder schreiben Sie uns eine E-Mail. Wir schauen uns Ihr
            Vorhaben vor Ort an und melden uns zeitnah mit einem fairen Angebot – kostenlos und
            unverbindlich.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-5">
          <div className="border border-border bg-sand p-6 sm:p-10 lg:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
              So erreichen Sie uns
            </div>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Malerei Peter Wörndle
            </h3>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-brand px-8 text-base text-brand-foreground shadow-lg shadow-brand/20 hover:bg-brand/90"
              >
                <a href="tel:08084432" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> 08084 432
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-2 border-ink/15 px-8 text-base hover:bg-ink/5"
              >
                <a href="mailto:info@malerei-woerndle.de" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" /> E-Mail schreiben
                </a>
              </Button>
            </div>

            <ul className="mt-10 space-y-5 border-t border-border pt-8 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <span className="text-foreground">
                  Pater-Rupert-Mayer-Siedlung 20
                  <br />
                  84416 Taufkirchen (Vils)
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <a
                  href="tel:08084432"
                  className="-my-2 py-2 font-semibold text-ink hover:text-brand sm:my-0 sm:py-0"
                >
                  08084 432
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <a
                  href="mailto:info@malerei-woerndle.de"
                  className="-my-2 break-all py-2 font-semibold text-ink hover:text-brand sm:my-0 sm:py-0"
                >
                  info@malerei-woerndle.de
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div className="text-foreground">
                  <div>Dienstag bis Freitag: 9:00 – 17:00 Uhr</div>
                  <div className="text-muted-foreground">
                    Montag, Samstag und Sonntag: geschlossen
                  </div>
                </div>
              </li>
            </ul>
          </div>

          <aside className="lg:col-span-2">
            <div className="relative aspect-[4/3] overflow-hidden border border-border">
              {/* PLATZHALTER – austauschbar durch echte Kartenansicht oder Fassadenfoto */}
              <img
                src={fassadeImg}
                alt="Bayerische Hausfassade in Taufkirchen (Vils), Detailaufnahme"
                width={1408}
                height={1008}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
