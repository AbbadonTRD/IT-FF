
import React, { useEffect } from 'react';

const TermsOfUse = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-secondary/50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Nutzungsbedingungen</h1>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto prose prose-blue dark:prose-invert">
          <h2>1. Geltungsbereich</h2>
          <p>
            Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Geschäftsbeziehungen zwischen 
            LocalSupport (Frauenfeld) und ihren Kunden. Maßgebend ist jeweils die zum Zeitpunkt des Vertragsschlusses 
            gültige Fassung.
          </p>
          
          <h2>2. Vertragspartner</h2>
          <p>
            Der Vertrag kommt zustande mit LocalSupport (Frauenfeld), Bahnhofstrasse 123, 8500 Frauenfeld, Schweiz.
          </p>
          
          <h2>3. Leistungsumfang</h2>
          <p>
            Der Umfang der Leistungen bestimmt sich nach der jeweiligen Leistungsbeschreibung im Angebot, im Vertrag 
            oder in der Auftragsbestätigung. LocalSupport (Frauenfeld) erbringt seine Dienstleistungen nach dem aktuellen 
            Stand der Technik. Die Leistungen werden grundsätzlich zu den üblichen Geschäftszeiten erbracht, soweit 
            nichts anderes vereinbart wurde.
          </p>
          
          <h3>3.1 IT-Support und Beratung</h3>
          <p>
            LocalSupport (Frauenfeld) bietet IT-Supportleistungen und Beratungsdienstleistungen im Bereich der 
            Informationstechnologie an. Diese umfassen unter anderem die Installation, Konfiguration und Wartung 
            von Hardware und Software, die Behebung von Störungen und Problemen, die Unterstützung bei der Nutzung 
            von IT-Systemen sowie die Beratung zu IT-Themen.
          </p>
          
          <h3>3.2 Remote-Support</h3>
          <p>
            Bei Remote-Support-Leistungen erfolgt die Unterstützung durch Fernzugriff auf die IT-Systeme des Kunden. 
            Der Kunde ist verpflichtet, die hierfür erforderlichen technischen Voraussetzungen zu schaffen und 
            LocalSupport (Frauenfeld) den Zugriff auf seine Systeme zu ermöglichen.
          </p>
          
          <h2>4. Mitwirkungspflichten des Kunden</h2>
          <p>
            Der Kunde ist verpflichtet, die für die Leistungserbringung notwendigen Mitwirkungshandlungen vorzunehmen. 
            Insbesondere hat er:
          </p>
          <ul>
            <li>alle für die Leistungserbringung notwendigen Informationen rechtzeitig zur Verfügung zu stellen,</li>
            <li>bei Vor-Ort-Terminen den Zugang zu den entsprechenden Räumlichkeiten und Systemen zu gewährleisten,</li>
            <li>bei Fernwartungen die Verbindung zum System entsprechend den Vorgaben von LocalSupport (Frauenfeld) herzustellen,</li>
            <li>seine Daten regelmäßig und anwendungsadäquat zu sichern und damit für den Fall eines Datenverlustes vorzusorgen.</li>
          </ul>
          
          <h2>5. Vergütung und Zahlungsbedingungen</h2>
          <p>
            Sofern keine anderen schriftlichen Vereinbarungen getroffen wurden, erfolgt die Vergütung der 
            Leistungen nach Aufwand zu den zum Zeitpunkt der Leistungserbringung gültigen Preisen von 
            LocalSupport (Frauenfeld). Die Abrechnung erfolgt in der Regel monatlich nachträglich.
          </p>
          <p>
            Rechnungen sind ohne Abzug innerhalb von 14 Tagen ab Rechnungsdatum zur Zahlung fällig. 
            Skonto wird nicht gewährt.
          </p>
          <p>
            Bei Zahlungsverzug ist LocalSupport (Frauenfeld) berechtigt, Verzugszinsen in gesetzlicher Höhe zu verlangen.
          </p>
          
          <h2>6. Haftung</h2>
          <p>
            LocalSupport (Frauenfeld) haftet für Schäden, die vorsätzlich oder grob fahrlässig verursacht wurden. 
            Bei leichter Fahrlässigkeit haftet LocalSupport (Frauenfeld) nur:
          </p>
          <ul>
            <li>für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit,</li>
            <li>für Schäden aus der Verletzung einer wesentlichen Vertragspflicht (d.h. einer Verpflichtung, deren 
              Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung 
              der Vertragspartner regelmäßig vertraut und vertrauen darf); in diesem Fall ist die Haftung jedoch auf 
              den Ersatz des vorhersehbaren, typischerweise eintretenden Schadens begrenzt.</li>
          </ul>
          
          <h2>7. Datenschutz und Geheimhaltung</h2>
          <p>
            LocalSupport (Frauenfeld) verpflichtet sich, die geltenden Datenschutzbestimmungen einzuhalten und 
            vom Kunden überlassene Daten nur im Rahmen der Leistungserbringung zu nutzen. Weitere Informationen 
            sind der Datenschutzerklärung zu entnehmen.
          </p>
          <p>
            Beide Parteien verpflichten sich, alle im Rahmen der Vertragserfüllung erlangten vertraulichen Informationen 
            und Betriebsgeheimnisse der jeweils anderen Partei zeitlich unbegrenzt vertraulich zu behandeln und nur im 
            Rahmen der vereinbarten Zweckbestimmung zu nutzen.
          </p>
          
          <h2>8. Schlussbestimmungen</h2>
          <p>
            Änderungen und Ergänzungen dieser AGB bedürfen der Schriftform. Dies gilt auch für die Änderung dieser 
            Schriftformklausel.
          </p>
          <p>
            Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, so wird die Wirksamkeit der übrigen 
            Bestimmungen hiervon nicht berührt.
          </p>
          <p>
            Es gilt das Recht der Schweizerischen Eidgenossenschaft. Gerichtsstand für alle Streitigkeiten aus oder im 
            Zusammenhang mit diesem Vertrag ist Frauenfeld, sofern der Kunde Kaufmann ist oder keinen allgemeinen 
            Gerichtsstand in der Schweiz hat.
          </p>
          
          <p className="text-sm mt-12">
            Stand: 01.05.2025
          </p>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUse;
