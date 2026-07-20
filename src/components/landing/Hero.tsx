import { Phone, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
// PLATZHALTER – austauschbar durch echtes Foto:
// Detailaufnahme einer frisch gestrichenen Wand mit sauberer Kante an Holzrahmen
import heroImg from "@/assets/hero-wand.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <span className="mb-6 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-brand">
            <span className="h-px w-8 bg-brand" />
            Malerbetrieb seit Generationen
          </span>
          <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-6xl sm:leading-[1.02] lg:text-7xl">
            Ihr Malerbetrieb in
            <br />
            <span className="text-brand">Taufkirchen.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-7 sm:text-lg">
            Professionelle Malerarbeiten für Ihr Zuhause. Zuverlässig, sauber und mit
            Handschlagqualität – vom Innenanstrich bis zur kompletten Fassade.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-brand px-8 text-base text-brand-foreground shadow-lg shadow-brand/20 hover:bg-brand/90"
            >
              <a href="#kontakt">Kostenloses Angebot anfragen</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-2 border-ink/15 px-8 text-base hover:bg-ink/5"
            >
              <a href="tel:08084432" className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> 08084 432
              </a>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <span className="text-sm">
                <span className="font-semibold text-ink">4,8</span>
                <span className="text-muted-foreground"> bei Google</span>
              </span>
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <span className="text-sm text-muted-foreground">
              Familienbetrieb · persönlich und vor Ort
            </span>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-muted sm:aspect-[4/5] lg:aspect-[3/4]">
            <img
              src={heroImg}
              alt="Detailaufnahme einer frisch gestrichenen Innenwand mit sauberer Kante am Holzrahmen"
              width={1200}
              height={1408}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 right-4 flex items-center justify-between border-l-4 border-brand bg-background px-5 py-4 shadow-xl sm:left-auto sm:right-6 sm:w-64">
            <div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                Seit 1980er Jahre
              </div>
              <div className="font-serif text-base font-semibold text-ink">
                Handschlagqualität
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
