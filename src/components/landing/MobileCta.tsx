import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Feste Aktionsleiste am unteren Rand – nur auf Smartphones (< 640px).
 * Erscheint erst, wenn der Hero-Bereich mit den Haupt-Buttons weggescrollt ist,
 * damit sie die Startansicht nicht doppelt.
 */
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur transition-transform duration-300 sm:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch gap-2 px-4 py-3">
        <a
          href="tel:08084432"
          className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink/15 py-3 text-base font-semibold text-ink"
        >
          <Phone className="h-4 w-4" /> Anrufen
        </a>
        <a
          href="#kontakt"
          className="flex flex-1 items-center justify-center rounded-full bg-brand py-3 text-base font-semibold text-brand-foreground shadow-lg shadow-brand/20"
        >
          Angebot anfragen
        </a>
      </div>
    </div>
  );
}
