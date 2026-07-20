const services = [
  {
    num: "01",
    title: "Innenanstriche",
    text: "Wände und Decken – sauber vorbereitet, präzise gestrichen, saubere Kanten und keine Farbspritzer auf Ihrem Boden.",
  },
  {
    num: "02",
    title: "Tapezierarbeiten",
    text: "Vom klassischen Raufaser bis zur Designtapete. Faltenfrei angebracht, passgenau geschnitten.",
  },
  {
    num: "03",
    title: "Fassadenanstriche",
    highlight: true,
    text: "Langlebiger Wetterschutz und frische Optik für Ihr Haus. Inklusive Gerüstplanung und fachgerechter Untergrund­vorbereitung.",
  },
  {
    num: "04",
    title: "Lackierarbeiten",
    text: "Türen, Fenster, Heizkörper und Holzverkleidungen – lackiert wie neu, mit sauberer Oberfläche.",
  },
  {
    num: "05",
    title: "Renovierung",
    text: "Von der Kleinreparatur bis zum kompletten Zimmer. Alles aus einer Hand, ohne Koordinations­aufwand für Sie.",
  },
  {
    num: "06",
    title: "Beratung vor Ort",
    text: "Wir kommen vorbei, schauen uns alles an und beraten Sie ehrlich – kostenlos und unverbindlich.",
  },
];

export function Leistungen() {
  return (
    <section id="leistungen" className="scroll-mt-20 bg-background py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3 md:items-end md:gap-10">
          <div className="md:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Leistungen
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Alles rund um Farbe
              <br className="hidden sm:inline" /> und Fassade.
            </h2>
          </div>
          <p className="text-muted-foreground md:pb-3">
            Ob einzelner Raum oder komplettes Haus – wir übernehmen die Arbeit,
            damit Sie sich zurücklehnen können.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden border border-border bg-border sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.num}
              className={`group flex flex-col gap-4 p-6 transition-colors sm:gap-5 sm:p-10 ${
                s.highlight
                  ? "bg-brand text-brand-foreground"
                  : "bg-background hover:bg-sand"
              }`}
            >
              <div
                className={`font-serif text-3xl font-semibold ${
                  s.highlight ? "text-brand-foreground/70" : "text-brand/60"
                }`}
              >
                {s.num}
              </div>
              <h3
                className={`font-serif text-2xl font-semibold ${
                  s.highlight ? "text-brand-foreground" : "text-ink"
                }`}
              >
                {s.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  s.highlight ? "text-brand-foreground/85" : "text-muted-foreground"
                }`}
              >
                {s.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
