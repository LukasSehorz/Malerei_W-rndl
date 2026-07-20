import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, Section } from "@/components/legal/LegalPage";

export const Route = createFileRoute("/agb")({
  head: () => ({
    meta: [
      { title: "AGB – Malerei Peter Wörndle" },
      {
        name: "description",
        content: "Allgemeine Geschäftsbedingungen der Malerei Peter Wörndle, Taufkirchen (Vils).",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage
      title="Allgemeine Geschäftsbedingungen"
      intro="Diese Bedingungen gelten für alle Verträge zwischen der Malerei Peter Wörndle und ihren Kundinnen und Kunden."
      updated="Juli 2026"
    >
      <Section title="§ 1 Geltungsbereich">
        <p>
          Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge über Malerarbeiten,
          Tapezier-, Lackier- und Fassadenarbeiten sowie damit verbundene Leistungen zwischen der
          Malerei Peter Wörndle, Pater-Rupert-Mayer-Siedlung 20, 84416 Taufkirchen (Vils)
          – nachfolgend „Auftragnehmer" – und dem Auftraggeber.
        </p>
        <p>
          Abweichende Bedingungen des Auftraggebers werden nicht Vertragsbestandteil, es sei denn,
          der Auftragnehmer stimmt ihrer Geltung ausdrücklich schriftlich zu.
        </p>
        <p>
          Verbraucher im Sinne dieser AGB ist jede natürliche Person, die ein Rechtsgeschäft zu
          Zwecken abschließt, die überwiegend weder ihrer gewerblichen noch ihrer selbständigen
          beruflichen Tätigkeit zugerechnet werden können (§ 13 BGB).
        </p>
      </Section>

      <Section title="§ 2 Angebot und Vertragsschluss">
        <p>
          Die Darstellung der Leistungen auf dieser Website stellt kein bindendes Angebot dar,
          sondern eine unverbindliche Aufforderung zur Anfrage.
        </p>
        <p>
          Angebote des Auftragnehmers sind freibleibend. Die Bindefrist eines konkreten Angebots
          ergibt sich aus dem Angebot selbst. Der Vertrag kommt durch die schriftliche
          Auftragsbestätigung des Auftragnehmers oder durch Beginn der Ausführung zustande.
        </p>
        <p>
          Kostenvoranschläge sind unverbindlich, soweit nichts anderes vereinbart ist. Die
          Erstellung eines Angebots nach Besichtigung vor Ort ist kostenlos.
        </p>
      </Section>

      <Section title="§ 3 Leistungsumfang">
        <p>
          Der Umfang der Leistungen ergibt sich aus dem Angebot beziehungsweise der
          Auftragsbestätigung. Zusätzliche Arbeiten, die während der Ausführung erforderlich werden,
          werden dem Auftraggeber vorab mitgeteilt und bedürfen einer gesonderten Vereinbarung.
        </p>
        <p>
          Der Auftragnehmer ist berechtigt, für die Ausführung geeignete Nachunternehmer
          einzusetzen. Die Verantwortung gegenüber dem Auftraggeber bleibt hiervon unberührt.
        </p>
      </Section>

      <Section title="§ 4 Preise und Zahlung">
        <p>
          Alle Preise verstehen sich in Euro. Gegenüber Verbrauchern werden Preise einschließlich
          der gesetzlichen Umsatzsteuer angegeben, gegenüber Unternehmern zuzüglich Umsatzsteuer.
        </p>
        <p>
          Rechnungen sind nach Zugang ohne Abzug zahlbar, sofern auf der Rechnung oder im Angebot
          kein abweichendes Zahlungsziel angegeben ist.
        </p>
        <p>
          Bei umfangreicheren Aufträgen können angemessene Abschlagszahlungen entsprechend dem
          Leistungsfortschritt vereinbart werden. Kommt der Auftraggeber in Zahlungsverzug, gelten
          die gesetzlichen Verzugszinsen nach § 288 BGB.
        </p>
        <p>
          Hinweis für Privatkunden: Für Handwerkerleistungen im eigenen Haushalt kann die
          Steuerermäßigung nach § 35 a EStG in Anspruch genommen werden. Die Rechnung weist den
          Lohnanteil hierfür gesondert aus. Voraussetzung ist die unbare Zahlung.
        </p>
      </Section>

      <Section title="§ 5 Ausführungsfristen und Mitwirkung des Auftraggebers">
        <p>
          Vereinbarte Termine werden nach bestem Bemühen eingehalten. Verzögerungen durch höhere
          Gewalt, Witterungseinflüsse bei Außenarbeiten, Lieferengpässe oder vom Auftraggeber zu
          vertretende Umstände verlängern die Ausführungsfrist angemessen.
        </p>
        <p>Der Auftraggeber stellt sicher, dass</p>
        <ul className="ml-5 list-disc space-y-1">
          <li>die Räume beziehungsweise Flächen zum vereinbarten Termin zugänglich und geräumt sind,</li>
          <li>Strom und Wasser unentgeltlich zur Verfügung stehen,</li>
          <li>
            empfindliche Gegenstände und Möbel entfernt oder, soweit vereinbart, zum Abdecken
            freigegeben sind.
          </li>
        </ul>
        <p>
          Entstehen dem Auftragnehmer durch unterlassene Mitwirkung Mehraufwendungen oder
          Wartezeiten, können diese gesondert berechnet werden.
        </p>
      </Section>

      <Section title="§ 6 Abnahme">
        <p>
          Nach Fertigstellung erfolgt die gemeinsame Abnahme der Leistung. Der Auftraggeber ist zur
          Abnahme verpflichtet, sobald die Leistung im Wesentlichen vertragsgemäß erbracht ist.
          Unwesentliche Mängel berechtigen nicht zur Verweigerung der Abnahme.
        </p>
        <p>
          Nimmt der Auftraggeber die Leistung nicht innerhalb einer ihm gesetzten angemessenen Frist
          ab, obwohl er dazu verpflichtet ist, gilt die Abnahme nach Fristablauf als erfolgt
          (§ 640 Abs. 2 BGB). Gegenüber Verbrauchern gilt dies nur, wenn der Auftragnehmer auf
          diese Rechtsfolge in Textform hingewiesen hat.
        </p>
      </Section>

      <Section title="§ 7 Mängelansprüche">
        <p>
          Es gelten die gesetzlichen Bestimmungen des Werkvertragsrechts (§§ 631 ff. BGB). Bei
          Mängeln hat der Auftragnehmer zunächst das Recht zur Nacherfüllung.
        </p>
        <p>
          Die Verjährungsfrist für Mängelansprüche beträgt bei Arbeiten an einem Bauwerk fünf Jahre,
          im Übrigen zwei Jahre ab Abnahme.
        </p>
        <p>
          Keine Mängelhaftung besteht für Schäden, die auf natürlicher Abnutzung, unsachgemäßer
          Behandlung, baulichen Vorschäden oder auf einem vom Auftraggeber vorgegebenen, vom
          Auftragnehmer beanstandeten Untergrund oder Material beruhen.
        </p>
      </Section>

      <Section title="§ 8 Haftung">
        <p>
          Der Auftragnehmer haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei der
          Verletzung von Leben, Körper oder Gesundheit.
        </p>
        <p>
          Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten (Kardinalpflichten) ist
          die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt. Im Übrigen ist die
          Haftung ausgeschlossen.
        </p>
        <p>Die Haftung nach dem Produkthaftungsgesetz bleibt unberührt.</p>
      </Section>

      <Section title="§ 9 Widerrufsrecht für Verbraucher">
        <p>
          Verbraucher haben ein vierzehntägiges Widerrufsrecht, wenn der Vertrag außerhalb der
          Geschäftsräume des Auftragnehmers – etwa bei Ihnen zu Hause – oder ausschließlich über
          Fernkommunikationsmittel wie Telefon oder E-Mail geschlossen wurde.
        </p>
        <p className="text-foreground">
          <strong>Widerrufsbelehrung</strong>
        </p>
        <p>
          <strong>Widerrufsrecht.</strong> Sie haben das Recht, binnen vierzehn Tagen ohne Angabe
          von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem
          Tag des Vertragsabschlusses.
        </p>
        <p>
          Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (Malerei Peter Wörndle,
          Pater-Rupert-Mayer-Siedlung 20, 84416 Taufkirchen (Vils), Telefon 08084 432, E-Mail{" "}
          <a href="mailto:info@malerei-woerndle.de">info@malerei-woerndle.de</a>) mittels einer
          eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über
          Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das
          Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.
        </p>
        <p>
          Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung
          des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.
        </p>
        <p>
          <strong>Folgen des Widerrufs.</strong> Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen
          alle Zahlungen, die wir von Ihnen erhalten haben, unverzüglich und spätestens binnen
          vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses
          Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe
          Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn,
          mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen
          dieser Rückzahlung Entgelte berechnet.
        </p>
        <p>
          Haben Sie verlangt, dass die Dienstleistung während der Widerrufsfrist beginnen soll, so
          haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem
          Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses
          Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang
          der im Vertrag vorgesehenen Dienstleistungen entspricht.
        </p>
        <p className="text-foreground">
          <strong>Muster-Widerrufsformular</strong>
        </p>
        <p>
          (Wenn Sie den Vertrag widerrufen wollen, füllen Sie bitte dieses Formular aus und senden
          Sie es zurück.)
        </p>
        <p className="whitespace-pre-line rounded border border-border bg-sand p-4 text-foreground">
          {`An: Malerei Peter Wörndle, Pater-Rupert-Mayer-Siedlung 20, 84416 Taufkirchen (Vils),
E-Mail: info@malerei-woerndle.de

Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die
Erbringung der folgenden Dienstleistung:

_______________________________________________

Bestellt am (*) / erhalten am (*): ____________
Name des/der Verbraucher(s): __________________
Anschrift des/der Verbraucher(s): _____________

Unterschrift (nur bei Mitteilung auf Papier): _____________
Datum: ____________

(*) Unzutreffendes streichen.`}
        </p>
      </Section>

      <Section title="§ 10 Schlussbestimmungen">
        <p>
          Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Bei
          Verbrauchern gilt diese Rechtswahl nur, soweit dadurch der Schutz zwingender Vorschriften
          des Staates des gewöhnlichen Aufenthalts nicht entzogen wird.
        </p>
        <p>
          Ist der Auftraggeber Kaufmann, juristische Person des öffentlichen Rechts oder
          öffentlich-rechtliches Sondervermögen, ist Gerichtsstand der Sitz des Auftragnehmers.
        </p>
        <p>
          Sollte eine Bestimmung dieser AGB unwirksam sein, bleibt die Wirksamkeit der übrigen
          Bestimmungen unberührt.
        </p>
      </Section>
    </LegalPage>
  );
}
