/**
 * Cookie-Einwilligung (DSGVO / § 25 TDDDG) fuer den Google Tag Manager.
 *
 * Die Voreinstellung ("denied") wird bereits im <head> gesetzt – siehe
 * `consentBootstrapScript` in `src/lib/gtm.ts`. Dieses Modul kuemmert sich um
 * das Lesen, Speichern und Weitergeben der Nutzerentscheidung im Browser.
 */

/** localStorage-Schluessel. Version im Namen, damit spaetere Aenderungen
 *  an den Kategorien eine erneute Abfrage ausloesen koennen. */
export const CONSENT_STORAGE_KEY = "cookie_consent_v1";

/** Event, mit dem sich der Einwilligungs-Dialog von ueberall erneut oeffnen
 *  laesst (z. B. ueber den Footer-Link „Cookie-Einstellungen"). */
export const OPEN_CONSENT_SETTINGS_EVENT = "open-cookie-settings";

/** Event, das nach jeder gespeicherten Entscheidung ausgeloest wird. */
export const CONSENT_CHANGED_EVENT = "cookie-consent-changed";

export type ConsentChoice = {
  /** Technisch notwendig – immer aktiv, nicht abwaehlbar. */
  necessary: true;
  /** Statistik / Reichweitenmessung. */
  analytics: boolean;
  /** Marketing / Remarketing. */
  marketing: boolean;
  /** Zeitpunkt der Entscheidung (Nachweispflicht Art. 7 Abs. 1 DSGVO). */
  ts: number;
};

type ConsentWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function getWindow(): ConsentWindow | null {
  return typeof window === "undefined" ? null : (window as ConsentWindow);
}

/** Liest die gespeicherte Entscheidung. `null`, wenn noch keine vorliegt. */
export function readConsent(): ConsentChoice | null {
  const w = getWindow();
  if (!w) return null;
  try {
    const raw = w.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentChoice> | null;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      necessary: true,
      analytics: parsed.analytics === true,
      marketing: parsed.marketing === true,
      ts: typeof parsed.ts === "number" ? parsed.ts : Date.now(),
    };
  } catch {
    // Privater Modus oder blockierter Speicher – dann gilt „keine Einwilligung".
    return null;
  }
}

/** Meldet die Entscheidung an den Consent Mode v2 und den dataLayer. */
function pushConsentUpdate(choice: ConsentChoice) {
  const w = getWindow();
  if (!w) return;

  w.dataLayer = w.dataLayer || [];
  // gtag() wird im Head-Bootstrap definiert; defensiv fuer den Fall, dass das
  // Skript (z. B. durch einen Blocker) nicht ausgefuehrt wurde.
  const gtag =
    w.gtag ||
    function gtagFallback(...args: unknown[]) {
      (w.dataLayer as unknown[]).push(args);
    };

  const marketing = choice.marketing ? "granted" : "denied";
  gtag("consent", "update", {
    ad_storage: marketing,
    ad_user_data: marketing,
    ad_personalization: marketing,
    analytics_storage: choice.analytics ? "granted" : "denied",
  });

  w.dataLayer.push({
    event: "consent_update",
    cookie_consent_analytics: choice.analytics,
    cookie_consent_marketing: choice.marketing,
  });
}

/** Speichert die Entscheidung, aktualisiert den Consent Mode und informiert die UI. */
export function saveConsent(input: { analytics: boolean; marketing: boolean }): ConsentChoice {
  const choice: ConsentChoice = {
    necessary: true,
    analytics: input.analytics,
    marketing: input.marketing,
    ts: Date.now(),
  };

  const w = getWindow();
  if (w) {
    try {
      w.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(choice));
    } catch {
      // Speichern nicht moeglich – die Auswahl gilt dann nur fuer diesen Aufruf.
    }
    pushConsentUpdate(choice);
    w.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: choice }));
  }

  return choice;
}

/** Oeffnet den Einwilligungs-Dialog erneut (Widerruf / Aenderung). */
export function openConsentSettings() {
  const w = getWindow();
  if (!w) return;
  w.dispatchEvent(new Event(OPEN_CONSENT_SETTINGS_EVENT));
}
