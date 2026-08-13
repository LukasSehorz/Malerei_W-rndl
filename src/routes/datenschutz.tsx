import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, Section, Todo } from "@/components/legal/LegalPage";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutzerklärung – Malerei Peter Wörndle" },
      {
        name: "description",
        content: "Informationen zur Verarbeitung personenbezogener Daten nach DSGVO.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <LegalPage
      title="Datenschutzerklärung"
      intro="Wir freuen uns über Ihr Interesse an unserem Betrieb. Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Nachfolgend informieren wir Sie darüber, welche Daten wir erheben und wofür wir sie verwenden."
      updated="August 2026"
    >
      <Section title="1. Verantwortlicher">
        <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
        <p className="text-foreground">
          Malerei Peter Wörndle
          <br />
          Peter Wörndle
          <br />
          Pater-Rupert-Mayer-Siedlung 20
          <br />
          84416 Taufkirchen (Vils)
          <br />
          Telefon: <a href="tel:08084432">08084 432</a>
          <br />
          E-Mail: <a href="mailto:info@malerei-woerndle.de">info@malerei-woerndle.de</a>
        </p>
        <p>
          Ein Datenschutzbeauftragter ist gesetzlich nicht bestellt, da die Voraussetzungen des
          Art. 37 DSGVO bzw. § 38 BDSG nicht vorliegen.
        </p>
      </Section>

      <Section title="2. Ihre Rechte">
        <p>Sie haben jederzeit das Recht auf:</p>
        <ul className="ml-5 list-disc space-y-1">
          <li>Auskunft über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
          <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>
            Widerspruch gegen die Verarbeitung, soweit diese auf einem berechtigten Interesse beruht
            (Art. 21 DSGVO)
          </li>
          <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 DSGVO)</li>
        </ul>
        <p>
          Zur Ausübung genügt eine formlose Nachricht an{" "}
          <a href="mailto:info@malerei-woerndle.de">info@malerei-woerndle.de</a>.
        </p>
      </Section>

      <Section title="3. Beschwerderecht bei der Aufsichtsbehörde">
        <p>
          Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren
          (Art. 77 DSGVO). Für unseren Betrieb zuständig ist:
        </p>
        <p className="text-foreground">
          Bayerisches Landesamt für Datenschutzaufsicht (BayLDA)
          <br />
          Promenade 18, 91522 Ansbach
          <br />
          <a href="https://www.lda.bayern.de" target="_blank" rel="noreferrer">
            www.lda.bayern.de
          </a>
        </p>
      </Section>

      <Section title="4. Hosting und Server-Logfiles">
        <p>Diese Website wird gehostet von:</p>
        <p className="text-foreground">
          Netlify, Inc.
          <br />
          512 2nd Street, Suite 200
          <br />
          San Francisco, CA 94107, USA
        </p>
        <p>
          Beim Aufruf der Website erhebt der Anbieter automatisch Informationen, die Ihr Browser
          übermittelt (sogenannte Server-Logfiles): IP-Adresse, Datum und Uhrzeit des Zugriffs,
          Name und URL der abgerufenen Datei, verwendeter Browser und Betriebssystem sowie die
          zuvor besuchte Seite (Referrer). Diese Daten dienen ausschließlich dem sicheren und
          stabilen Betrieb der Website sowie der Abwehr von Angriffen.
        </p>
        <p>
          Rechtsgrundlage ist unser berechtigtes Interesse an einer technisch fehlerfreien
          Bereitstellung (Art. 6 Abs. 1 lit. f DSGVO). Eine Zusammenführung dieser Daten mit
          anderen Datenquellen findet nicht statt.
        </p>
        <p>
          <strong>Datenübermittlung in die USA:</strong> Netlify hat seinen Sitz in den Vereinigten
          Staaten. Beim Aufruf der Website kann Ihre IP-Adresse an Server in den USA übermittelt
          werden. Netlify ist unter dem EU-U.S. Data Privacy Framework zertifiziert; die
          EU-Kommission hat für auf dieser Grundlage übermittelte Daten mit Beschluss vom
          10. Juli 2023 ein angemessenes Datenschutzniveau festgestellt. Ergänzend werden die
          Standardvertragsklauseln der EU-Kommission verwendet.
        </p>
        <p>
          Weitere Informationen finden Sie in der Datenschutzerklärung von Netlify unter{" "}
          <a href="https://www.netlify.com/privacy/" target="_blank" rel="noreferrer">
            netlify.com/privacy
          </a>
          .
        </p>
        <p>
          Mit Netlify besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO
          (Data Processing Addendum). Netlify verarbeitet die Daten ausschließlich weisungsgebunden
          zum Zweck der Bereitstellung dieser Website.
        </p>
      </Section>

      <Section title="5. SSL-/TLS-Verschlüsselung">
        <p>
          Diese Website nutzt aus Sicherheitsgründen eine SSL-/TLS-Verschlüsselung. Eine
          verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers mit
          „https://" beginnt und ein Schloss-Symbol angezeigt wird. Daten, die Sie an uns
          übermitteln, können dadurch nicht von Dritten mitgelesen werden.
        </p>
      </Section>

      <Section title="6. Kontaktaufnahme per Telefon oder E-Mail">
        <p>
          Diese Website enthält <strong>kein Kontaktformular</strong>. Eine Datenerhebung über
          Eingabefelder findet nicht statt.
        </p>
        <p>
          Wenn Sie uns anrufen oder eine E-Mail an{" "}
          <a href="mailto:info@malerei-woerndle.de">info@malerei-woerndle.de</a> schreiben,
          verarbeiten wir die dabei von Ihnen mitgeteilten Angaben – etwa Name, Telefonnummer,
          E-Mail-Adresse und den Inhalt Ihres Anliegens – ausschließlich zur Bearbeitung Ihrer
          Anfrage und für den Fall von Anschlussfragen.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage auf den Abschluss
          eines Vertrages gerichtet ist, im Übrigen unser berechtigtes Interesse an der Beantwortung
          von Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p>
          Eine Weitergabe an Dritte erfolgt nicht. Wir löschen die Daten, sobald Ihr Anliegen
          abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
          Bei einem daraus entstehenden Auftrag gelten die handels- und steuerrechtlichen
          Aufbewahrungsfristen von sechs bzw. zehn Jahren.
        </p>
      </Section>

      <Section title="7. Cookies und Einwilligung">
        <p>
          Diese Website verwendet Cookies bzw. vergleichbare Speichertechniken. Alles, was für den
          Betrieb der Website nicht unbedingt erforderlich ist, setzen wir{" "}
          <strong>erst nach Ihrer ausdrücklichen Einwilligung</strong> ein. Beim ersten Aufruf
          erhalten Sie dazu einen Hinweis, in dem Sie zwischen „Alle akzeptieren", „Nur notwendige"
          und einer Auswahl einzelner Kategorien (Statistik/Analyse, Marketing) entscheiden können.
        </p>
        <p>
          Ihre Entscheidung speichern wir unter dem Eintrag <code>cookie_consent_v1</code> im
          lokalen Speicher Ihres Browsers. Dieser Eintrag ist technisch notwendig, damit wir Sie
          nicht bei jedem Seitenaufruf erneut fragen müssen; er wird nicht an uns übertragen.
        </p>
        <p>
          Rechtsgrundlage für einwilligungspflichtige Speicherungen ist Art. 6 Abs. 1 lit. a DSGVO
          in Verbindung mit § 25 Abs. 1 TDDDG, für technisch notwendige Speicherungen § 25 Abs. 2
          TDDDG und unser berechtigtes Interesse am sicheren Betrieb (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p>
          Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über den Link
          „Cookie-Einstellungen" im Fußbereich jeder Seite ändern oder widerrufen. Eine Übersicht
          aller Kategorien finden Sie in unserer <Link to="/cookies">Cookie-Erklärung</Link>.
        </p>
      </Section>

      <Section title="8. Google Tag Manager und Google Consent Mode v2">
        <p>
          Wir setzen den Google Tag Manager ein, einen Dienst der Google Ireland Limited, Gordon
          House, Barrow Street, Dublin 4, Irland. Der Tag Manager ist ein Verwaltungswerkzeug, über
          das Website-Tags gebündelt eingebunden werden. Er selbst erstellt keine Nutzungsprofile
          und speichert von sich aus keine Cookies mit personenbezogenen Daten; er kann jedoch
          weitere Dienste – etwa zur Reichweitenmessung oder Werbemessung – auslösen.
        </p>
        <p>
          Zur Steuerung nutzen wir den <strong>Google Consent Mode v2</strong>: Beim Laden der Seite
          werden die Signale <code>ad_storage</code>, <code>ad_user_data</code>,{" "}
          <code>ad_personalization</code> und <code>analytics_storage</code> zunächst auf „denied"
          (abgelehnt) gesetzt. Erst wenn Sie im Cookie-Hinweis zustimmen, werden die entsprechenden
          Signale auf „granted" (erteilt) gesetzt. Ohne Ihre Einwilligung werden dadurch keine
          Cookies zu Analyse- oder Marketingzwecken gesetzt oder ausgelesen.
        </p>
        <p>
          Beim Abruf des Tag Managers wird eine Verbindung zu Servern von Google hergestellt, wobei
          Ihre IP-Adresse übertragen wird. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1
          lit. a DSGVO.
        </p>
        <p>
          <strong>Datenübermittlung in die USA:</strong> Eine Verarbeitung durch die Google LLC in
          den Vereinigten Staaten ist nicht ausgeschlossen. Google LLC ist unter dem EU-U.S. Data
          Privacy Framework zertifiziert; die EU-Kommission hat hierfür mit Beschluss vom
          10. Juli 2023 ein angemessenes Datenschutzniveau festgestellt. Ergänzend werden die
          Standardvertragsklauseln der EU-Kommission verwendet. Mit Google besteht ein Vertrag zur
          Auftragsverarbeitung nach Art. 28 DSGVO.
        </p>
        <p>
          Weitere Informationen finden Sie in der{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
            Datenschutzerklärung von Google
          </a>
          .
        </p>
      </Section>

      <Section title="9. Schriftarten">
        <p>
          Die auf dieser Website verwendeten Schriftarten werden{" "}
          <strong>ausschließlich von unserem eigenen Server ausgeliefert</strong>. Es besteht keine
          Verbindung zu Google Fonts oder anderen externen Anbietern. Beim Laden der Schriften
          werden daher keine Daten an Dritte übermittelt.
        </p>
      </Section>

      <Section title="10. Keine weiteren externen Dienste">
        <p>
          Über den unter Ziffer 8 beschriebenen Google Tag Manager hinaus bindet diese Website keine
          externen Inhalte ein. Es werden insbesondere keine Kartendienste (z. B. Google Maps),
          keine Social-Media-Plugins und keine Videoplattformen verwendet. Ohne Ihre Einwilligung
          wird beim Besuch der Seiten außer zu unserem Hoster keine Verbindung zu Dritten
          aufgebaut, die Ihr Verhalten auswertet.
        </p>
      </Section>

      <Section title="11. Keine automatisierte Entscheidungsfindung">
        <p>
          Eine automatisierte Entscheidungsfindung einschließlich Profiling nach Art. 22 DSGVO
          findet nicht statt.
        </p>
      </Section>

      <Section title="12. Änderungen dieser Datenschutzerklärung">
        <p>
          Wir passen diese Datenschutzerklärung an, sobald Änderungen unserer Leistungen oder der
          Rechtslage dies erforderlich machen. Es gilt jeweils die beim Besuch abrufbare Fassung.
        </p>
      </Section>
    </LegalPage>
  );
}
