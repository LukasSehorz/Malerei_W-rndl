import { Link } from "@tanstack/react-router";
import { Cookie } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Switch } from "@/components/ui/switch";
import {
  OPEN_CONSENT_SETTINGS_EVENT,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from "@/lib/consent";

/**
 * Cookie-Banner mit Opt-in nach DSGVO / § 25 TDDDG.
 *
 * Erscheint nur, solange keine Entscheidung gespeichert ist, und laesst sich
 * ueber das Event `open-cookie-settings` (Footer, Cookie-Seite) erneut oeffnen.
 * Die eigentliche Steuerung der Google-Dienste laeuft ueber den Consent Mode v2
 * (siehe src/lib/consent.ts und src/lib/gtm.ts).
 */
export function CookieConsent() {
  // Erst nach dem Mounten sichtbar – der Server kennt den localStorage nicht.
  const [visible, setVisible] = useState(false);
  const [details, setDetails] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [hasChoice, setHasChoice] = useState(true);

  const applyStored = useCallback((stored: ConsentChoice | null) => {
    setAnalytics(stored?.analytics ?? false);
    setMarketing(stored?.marketing ?? false);
  }, []);

  useEffect(() => {
    const stored = readConsent();
    applyStored(stored);
    setHasChoice(stored !== null);
    if (!stored) setVisible(true);

    const onOpen = () => {
      const current = readConsent();
      applyStored(current);
      setHasChoice(current !== null);
      setDetails(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_CONSENT_SETTINGS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONSENT_SETTINGS_EVENT, onOpen);
  }, [applyStored]);

  const persist = useCallback((next: { analytics: boolean; marketing: boolean }) => {
    saveConsent(next);
    setAnalytics(next.analytics);
    setMarketing(next.marketing);
    setHasChoice(true);
    setDetails(false);
    setVisible(false);
  }, []);

  // Escape schliesst nur, wenn bereits eine Entscheidung vorliegt – sonst
  // waere der Banner wegklickbar, ohne dass etwas gespeichert wurde.
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (details && !hasChoice) setDetails(false);
      else if (hasChoice) setVisible(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, details, hasChoice]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
      {/* Abdunkelung – nur in der Detailansicht, damit der schlanke Banner die
          Seite nicht unnoetig blockiert. */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-ink/50 transition-opacity ${
          details ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => hasChoice && setVisible(false)}
      />

      <div
        role="dialog"
        aria-modal={details}
        aria-labelledby="cookie-consent-title"
        className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-y-auto border border-border bg-background shadow-2xl sm:m-6 sm:max-h-[85dvh]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="p-5 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-brand">
              <Cookie className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                Datenschutz
              </span>
              <h2
                id="cookie-consent-title"
                className="mt-1.5 font-serif text-xl font-bold leading-tight text-ink sm:text-2xl"
              >
                Wir fragen kurz nach.
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Für den Betrieb dieser Website nutzen wir nur technisch notwendige Speicherungen.
            Zusätzlich möchten wir über den Google Tag Manager auswerten, wie unsere Seite genutzt
            wird, und Werbung messen. Das geschieht ausschließlich mit Ihrer Einwilligung – Sie
            können diese jederzeit ändern oder widerrufen. Einzelheiten in unserer{" "}
            <Link
              to="/datenschutz"
              className="text-brand underline underline-offset-2 hover:no-underline"
            >
              Datenschutzerklärung
            </Link>{" "}
            und der{" "}
            <Link
              to="/cookies"
              className="text-brand underline underline-offset-2 hover:no-underline"
            >
              Cookie-Erklärung
            </Link>
            .
          </p>

          {details && (
            <div className="mt-6 divide-y divide-border border-y border-border">
              <Category
                title="Notwendig"
                description="Sichert die Grundfunktionen der Website und speichert Ihre Auswahl aus diesem Hinweis. Ohne diese Speicherung funktioniert die Seite nicht."
                checked
                disabled
                note="Immer aktiv"
              />
              <Category
                title="Statistik / Analyse"
                description="Anonymisierte Auswertung, welche Seiten wie oft aufgerufen werden. Hilft uns, das Angebot zu verbessern. (Google Consent Mode: analytics_storage)"
                checked={analytics}
                onChange={setAnalytics}
              />
              <Category
                title="Marketing"
                description="Messung von Werbeanzeigen und Wiedererkennung über Websites hinweg. (Google Consent Mode: ad_storage, ad_user_data, ad_personalization)"
                checked={marketing}
                onChange={setMarketing}
              />
            </div>
          )}

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row-reverse sm:items-center">
            <button
              type="button"
              onClick={() => persist({ analytics: true, marketing: true })}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/20 transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
            >
              Alle akzeptieren
            </button>

            {details ? (
              <button
                type="button"
                onClick={() => persist({ analytics, marketing })}
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
              >
                Auswahl speichern
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setDetails(true)}
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-ink/15 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:w-auto"
              >
                Einstellungen
              </button>
            )}

            <button
              type="button"
              onClick={() => persist({ analytics: false, marketing: false })}
              className="inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:mr-auto sm:w-auto sm:px-2"
            >
              Nur notwendige
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1
            TDDDG. Der Widerruf ist jederzeit über den Link „Cookie-Einstellungen" im Fußbereich
            möglich.
          </p>
        </div>
      </div>
    </div>
  );
}

function Category({
  title,
  description,
  checked,
  onChange,
  disabled,
  note,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
  note?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-ink">{title}</div>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1 pt-0.5">
        <Switch
          checked={checked}
          onCheckedChange={onChange}
          disabled={disabled}
          aria-label={title}
          className="data-[state=checked]:bg-brand"
        />
        {note && (
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{note}</span>
        )}
      </div>
    </div>
  );
}
