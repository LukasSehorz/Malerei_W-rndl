import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, Section, Todo } from "@/components/legal/LegalPage";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [
      { title: "Impressum – Malerei Peter Wörndle" },
      {
        name: "description",
        content: "Impressum und Anbieterkennzeichnung der Malerei Peter Wörndle in Taufkirchen (Vils).",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage title="Impressum" intro="Angaben gemäß § 5 TMG" updated="Juli 2026">
      <Section title="Anbieter">
        <p className="text-foreground">
          Malerei Peter Wörndle
          <br />
          Inhaber: Peter Wörndle
          <br />
          Pater-Rupert-Mayer-Siedlung 20
          <br />
          84416 Taufkirchen (Vils)
          <br />
          Deutschland
        </p>
        <p>
          Rechtsform: <Todo>Einzelunternehmen, GbR oder GmbH?</Todo>
        </p>
      </Section>

      <Section title="Kontakt">
        <p className="text-foreground">
          Telefon: <a href="tel:08084432">08084 432</a>
          <br />
          E-Mail: <a href="mailto:info@malerei-woerndle.de">info@malerei-woerndle.de</a>
        </p>
      </Section>

      <Section title="Umsatzsteuer">
        <p>
          Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
          <br />
          <Todo>USt-IdNr. – oder Hinweis auf Kleinunternehmerregelung nach § 19 UStG</Todo>
        </p>
      </Section>

      <Section title="Berufsrechtliche Angaben">
        <p>
          Gesetzliche Berufsbezeichnung: Maler und Lackierer (verliehen in der Bundesrepublik
          Deutschland)
        </p>
        <p>
          Zuständige Kammer: <Todo>zuständige Handwerkskammer – für Taufkirchen (Vils)
          voraussichtlich die Handwerkskammer für München und Oberbayern, bitte bestätigen</Todo>
        </p>
        <p>
          Eintragung in die Handwerksrolle: <Todo>Betriebsnummer der Handwerksrolle</Todo>
        </p>
        <p>
          Es gelten die Handwerksordnung (HwO) sowie die Berufsordnung der zuständigen
          Handwerkskammer. Beide sind einsehbar unter{" "}
          <a href="https://www.gesetze-im-internet.de/hwo/" target="_blank" rel="noreferrer">
            gesetze-im-internet.de/hwo
          </a>
          .
        </p>
      </Section>

      <Section title="Redaktionell verantwortlich">
        <p className="text-foreground">
          Peter Wörndle
          <br />
          Anschrift wie oben
        </p>
        <p>Verantwortlich für journalistisch-redaktionelle Inhalte gemäß § 18 Abs. 2 MStV.</p>
      </Section>

      <Section title="Verbraucherstreitbeilegung">
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen (§ 36 Verbraucherstreitbeilegungsgesetz).
        </p>
      </Section>

      <Section title="Haftung für Inhalte">
        <p>
          Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten
          nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
          Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde
          Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
          Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von
          Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche
          Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung
          möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen entfernen wir diese Inhalte
          umgehend.
        </p>
      </Section>

      <Section title="Haftung für Links">
        <p>
          Unser Angebot enthält gegebenenfalls Links zu externen Websites Dritter, auf deren Inhalte
          wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
          übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
          Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
          Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren zum
          Zeitpunkt der Verlinkung nicht erkennbar. Bei Bekanntwerden von Rechtsverletzungen
          entfernen wir derartige Links umgehend.
        </p>
      </Section>

      <Section title="Urheberrecht">
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
          dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art
          der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen
          Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind
          nur für den privaten, nicht kommerziellen Gebrauch gestattet.
        </p>
      </Section>

      <Section title="Hinweis zu KI-generierten Inhalten">
        <p>
          Teile der Inhalte dieser Website (Texte und Bilder) wurden mit Unterstützung von
          künstlicher Intelligenz erstellt und redaktionell geprüft.
        </p>
      </Section>
    </LegalPage>
  );
}
