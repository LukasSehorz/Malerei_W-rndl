const facts = [
  "Familienbetrieb",
  "Region Taufkirchen (Vils)",
  "Privat- & Gewerbekunden",
  "4,8 Sterne bei Google",
];

export function TrustBar() {
  return (
    <section aria-label="Auf einen Blick" className="border-y border-border bg-sand">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {facts.map((f) => (
          <div
            key={f}
            className="border-border px-3 py-4 text-center text-sm font-medium text-ink odd:border-r [&:nth-child(-n+2)]:border-b md:px-6 md:py-6 md:first:pl-0 md:[&:nth-child(-n+2)]:border-b-0 md:[&:not(:last-child)]:border-r"
          >
            {f}
          </div>
        ))}
      </div>
    </section>
  );
}
