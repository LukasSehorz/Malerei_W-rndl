const steps = [
  {
    n: "1",
    title: "Anfrage stellen",
    text: "Kurze Nachricht per Formular oder ein Anruf. Sie beschreiben Ihr Vorhaben, wir melden uns zeitnah zurück.",
  },
  {
    n: "2",
    title: "Beratung & Aufmaß",
    text: "Wir kommen zu Ihnen, schauen uns alles in Ruhe an und besprechen mit Ihnen, was wirklich sinnvoll ist.",
  },
  {
    n: "3",
    title: "Festpreis-Angebot",
    text: "Sie erhalten ein transparentes, schriftliches Angebot. Kein Kleingedrucktes, keine versteckten Kosten.",
  },
  {
    n: "4",
    title: "Saubere Ausführung",
    text: "Wir arbeiten pünktlich, sauber abgedeckt und übergeben besenrein. Zugesagt ist zugesagt.",
  },
];

export function Ablauf() {
  return (
    <section id="ablauf" className="relative scroll-mt-20 overflow-hidden bg-marine text-marine-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-28 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-marine-foreground/60">
            So arbeiten wir
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.05] sm:text-5xl">
            In vier Schritten zur fertigen Arbeit.
          </h2>
          <p className="mt-5 text-marine-foreground/75">
            Kein Verkaufsdruck, kein umständlicher Ablauf. So sieht die Zusammenarbeit
            von der ersten Anfrage bis zur Übergabe aus.
          </p>
        </div>

        <ol className="mt-10 grid gap-x-8 gap-y-8 sm:mt-14 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="relative">
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-5xl font-bold text-brand">
                  {s.n}
                </span>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden h-px flex-1 bg-marine-foreground/20 lg:block"
                  />
                )}
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-marine-foreground/70">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
