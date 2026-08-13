import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { openConsentSettings } from "@/lib/consent";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <img
            src={logo}
            alt="Malerei Wörndle"
            width={734}
            height={300}
            loading="lazy"
            className="h-14 w-auto"
          />
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            Ihr Malerbetrieb in Taufkirchen (Vils). Innenanstriche, Fassaden, Tapezieren,
            Lackierarbeiten und Renovierung – aus einer Hand.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-wider text-white">
            Kontakt
          </div>
          <address className="mt-4 not-italic text-sm leading-relaxed">
            Pater-Rupert-Mayer-Siedlung 20
            <br />
            84416 Taufkirchen (Vils)
            <br />
            <a href="tel:08084432" className="mt-1 inline-block py-2 font-semibold text-white hover:underline sm:py-0">
              08084 432
            </a>
            <br />
            <a
              href="mailto:info@malerei-woerndle.de"
              className="inline-block break-all py-2 font-semibold text-white hover:underline sm:py-0"
            >
              info@malerei-woerndle.de
            </a>
          </address>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-wider text-white">
            Öffnungszeiten
          </div>
          <ul className="mt-4 space-y-1 text-sm">
            <li>Di – Fr: 9:00 – 17:00</li>
            <li className="text-white/50">Mo, Sa, So: geschlossen</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>© {new Date().getFullYear()} Malerei Peter Wörndle. Alle Rechte vorbehalten.</div>
          <div className="-my-2 flex flex-wrap gap-x-6 gap-y-1 sm:my-0">
            <Link to="/impressum" className="py-2 hover:text-white sm:py-0">Impressum</Link>
            <Link to="/datenschutz" className="py-2 hover:text-white sm:py-0">Datenschutz</Link>
            <Link to="/agb" className="py-2 hover:text-white sm:py-0">AGB</Link>
            <Link to="/cookies" className="py-2 hover:text-white sm:py-0">Cookies</Link>
            <button
              type="button"
              onClick={openConsentSettings}
              className="py-2 text-left hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:py-0"
            >
              Cookie-Einstellungen
            </button>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-6 text-xs text-white/60 sm:px-6 lg:px-8">
          Teile der Inhalte dieser Website wurden mit Unterstützung von KI erstellt.
        </div>
      </div>
    </footer>
  );
}
