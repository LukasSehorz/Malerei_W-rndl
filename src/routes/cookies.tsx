import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, Section } from "@/components/legal/LegalPage";
import { openConsentSettings } from "@/lib/consent";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie-Erklärung – Malerei Peter Wörndle" },
      {
        name: "description",
        content: "Informationen zum Einsatz von Cookies auf der Website der Malerei Peter Wörndle.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage
      title="Cookie-Erklärung"
      intro="Diese Seite erklärt, welche Cookies und vergleichbaren Speichertechniken auf unserer Website eingesetzt werden und wie Sie Ihre Einwilligung jederzeit ändern oder widerrufen können."
      updated="August 2026"
    >
      <Section title="Was sind Cookies?">
        <p>
          Cookies sind kleine Textdateien, die eine Website auf Ihrem Gerät ablegt. Sie können dazu
          dienen, eine Website funktionsfähig zu machen, Einstellungen zu speichern oder das
          Verhalten von Besuchern auszuwerten. Neben Cookies nutzen wir den lokalen Speicher Ihres
          Browsers (localStorage), um Ihre Auswahl aus dem Cookie-Hinweis festzuhalten.
        </p>
      </Section>

      <Section title="Ihre Einwilligung">
        <p>
          Alle Speicherungen, die für den Betrieb der Website nicht unbedingt erforderlich sind,
          setzen wir erst ein, <strong>nachdem Sie eingewilligt haben</strong>. Beim ersten Besuch
          erscheint dazu ein Hinweis mit den Auswahlmöglichkeiten „Alle akzeptieren", „Nur
          notwendige" und „Einstellungen". Bis zu Ihrer Entscheidung bleiben Statistik- und
          Marketing-Dienste blockiert.
        </p>
        <p>
          Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO in Verbindung mit
          § 25 Abs. 1 TDDDG. Für die technisch notwendigen Speicherungen ist nach § 25 Abs. 2 TDDDG
          keine Einwilligung erforderlich.
        </p>
      </Section>

      <Section title="Kategorien im Überblick">
        <p className="text-foreground">
          <strong>Notwendig (immer aktiv)</strong>
        </p>
        <p>
          Sichert die Grundfunktionen der Website. Hierunter fällt insbesondere der Eintrag{" "}
          <code>cookie_consent_v1</code> im lokalen Speicher Ihres Browsers, in dem Ihre
          Entscheidung aus dem Cookie-Hinweis samt Zeitstempel abgelegt wird. Ohne diesen Eintrag
          müssten wir Sie bei jedem Seitenaufruf erneut fragen. Der Eintrag wird nicht an uns
          übertragen und bleibt gespeichert, bis Sie ihn über Ihren Browser löschen.
        </p>
        <p className="text-foreground">
          <strong>Statistik / Analyse (optional)</strong>
        </p>
        <p>
          Auswertung, welche Seiten wie oft und wie lange aufgerufen werden. Diese Informationen
          helfen uns, unser Angebot zu verbessern. Im Google Consent Mode entspricht diese Kategorie
          der Einstellung <code>analytics_storage</code>.
        </p>
        <p className="text-foreground">
          <strong>Marketing (optional)</strong>
        </p>
        <p>
          Messung des Erfolgs von Werbeanzeigen und Wiedererkennung über Websites hinweg. Im Google
          Consent Mode entspricht diese Kategorie den Einstellungen <code>ad_storage</code>,{" "}
          <code>ad_user_data</code> und <code>ad_personalization</code>.
        </p>
      </Section>

      <Section title="Google Tag Manager und Google Consent Mode v2">
        <p>
          Zur Verwaltung der eingesetzten Website-Tags nutzen wir den Google Tag Manager, einen
          Dienst der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Der Tag
          Manager selbst erstellt keine Nutzungsprofile; er dient als technische Verwaltungsebene,
          über die einzelne Dienste – etwa zur Reichweitenmessung – ausgelöst werden können.
        </p>
        <p>
          Wir setzen den <strong>Google Consent Mode v2</strong> ein. Beim Aufruf der Website werden
          alle einwilligungspflichtigen Kategorien zunächst auf „abgelehnt" gesetzt. Erst wenn Sie
          zustimmen, werden die entsprechenden Signale auf „erteilt" gesetzt und Cookies gesetzt
          oder ausgelesen. Lehnen Sie ab, unterbleiben Speicherung und Auslesen.
        </p>
        <p>
          Beim Laden des Tag Managers wird eine Verbindung zu Servern von Google aufgebaut; dabei
          wird Ihre IP-Adresse übertragen. Eine Verarbeitung in den USA ist nicht ausgeschlossen.
          Google LLC ist unter dem EU-U.S. Data Privacy Framework zertifiziert; ergänzend werden die
          Standardvertragsklauseln der EU-Kommission verwendet. Weitere Informationen finden Sie in
          der{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Datenschutzerklärung von Google
          </a>
          .
        </p>
      </Section>

      <Section title="Einwilligung ändern oder widerrufen">
        <p>
          Sie können Ihre Auswahl jederzeit mit Wirkung für die Zukunft ändern. Ein Widerruf
          berührt nicht die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung.
        </p>
        <p>
          <button
            type="button"
            onClick={openConsentSettings}
            className="inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/20 transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Cookie-Einstellungen öffnen
          </button>
        </p>
        <p>
          Denselben Link finden Sie dauerhaft im Fußbereich jeder Seite unter
          „Cookie-Einstellungen".
        </p>
      </Section>

      <Section title="Keine weiteren externen Inhalte">
        <p>
          Abgesehen vom Google Tag Manager lädt diese Website keine Inhalte von fremden Servern
          nach. Die verwendeten Schriftarten werden von unserem eigenen Server ausgeliefert,
          Kartendienste und Social-Media-Plugins kommen nicht zum Einsatz. Einzelheiten finden Sie
          in unserer <Link to="/datenschutz">Datenschutzerklärung</Link>.
        </p>
      </Section>

      <Section title="Cookies im Browser verwalten">
        <p>
          Unabhängig von dieser Website können Sie Cookies jederzeit in den Einstellungen Ihres
          Browsers löschen oder deren Speicherung einschränken. Die Vorgehensweise unterscheidet
          sich je nach Browser und ist in dessen Hilfefunktion beschrieben. Wenn Sie den lokalen
          Speicher für diese Website löschen, entfernen Sie damit auch den Eintrag zu Ihrer
          Einwilligung – der Hinweis erscheint dann beim nächsten Besuch erneut.
        </p>
      </Section>

      <Section title="Änderungen">
        <p>
          Sollten wir künftig weitere Cookies oder Analysedienste einsetzen, aktualisieren wir diese
          Erklärung und holen – soweit erforderlich – vorab Ihre Einwilligung über den
          Cookie-Hinweis ein.
        </p>
      </Section>
    </LegalPage>
  );
}
