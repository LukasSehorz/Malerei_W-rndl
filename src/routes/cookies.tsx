import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, Section } from "@/components/legal/LegalPage";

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
      intro="Diese Seite erklärt, ob und wofür auf unserer Website Cookies eingesetzt werden."
      updated="Juli 2026"
    >
      <Section title="Was sind Cookies?">
        <p>
          Cookies sind kleine Textdateien, die eine Website auf Ihrem Gerät ablegt. Sie können dazu
          dienen, eine Website funktionsfähig zu machen, Einstellungen zu speichern oder das
          Verhalten von Besuchern auszuwerten.
        </p>
      </Section>

      <Section title="Welche Cookies setzen wir ein?">
        <p className="text-foreground">
          <strong>Derzeit setzt diese Website keine Cookies.</strong>
        </p>
        <p>
          Wir verwenden weder Analyse- oder Statistik-Cookies noch Cookies für Werbung oder
          Reichweitenmessung. Es findet keine Auswertung Ihres Nutzungsverhaltens und keine
          Profilbildung statt. Auch Dienste wie Google Analytics, der Meta-Pixel oder vergleichbare
          Werkzeuge kommen nicht zum Einsatz.
        </p>
        <p>
          Aus diesem Grund benötigt diese Website auch kein Cookie-Banner und keine
          Einwilligungsabfrage: Eine Einwilligung nach § 25 TDDDG ist nur erforderlich, wenn
          Informationen auf Ihrem Endgerät gespeichert oder ausgelesen werden, die für den Betrieb
          der Website nicht unbedingt erforderlich sind.
        </p>
      </Section>

      <Section title="Keine externen Inhalte">
        <p>
          Diese Website lädt keine Inhalte von fremden Servern nach. Die verwendeten Schriftarten
          werden von unserem eigenen Server ausgeliefert, Kartendienste und Social-Media-Plugins
          kommen nicht zum Einsatz. Es entsteht daher beim Surfen auf dieser Seite keine Verbindung
          zu Dritten. Einzelheiten finden Sie in unserer{" "}
          <Link to="/datenschutz">Datenschutzerklärung</Link>.
        </p>
      </Section>

      <Section title="Cookies im Browser verwalten">
        <p>
          Unabhängig von dieser Website können Sie Cookies jederzeit in den Einstellungen Ihres
          Browsers löschen oder deren Speicherung einschränken. Die Vorgehensweise unterscheidet
          sich je nach Browser und ist in dessen Hilfefunktion beschrieben.
        </p>
      </Section>

      <Section title="Änderungen">
        <p>
          Sollten wir künftig Cookies oder Analysedienste einsetzen, aktualisieren wir diese
          Erklärung und holen – soweit erforderlich – vorab Ihre Einwilligung über ein
          Cookie-Banner ein.
        </p>
      </Section>
    </LegalPage>
  );
}
