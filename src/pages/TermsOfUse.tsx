
import React, { useEffect } from 'react';
import { FileText, CheckCircle, Info, HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

const TermsOfUse = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/10 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 animate-fade-in">Nutzungsbedingungen</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Allgemeine Geschäftsbedingungen für die Nutzung der Dienstleistungen von LocalSupport (Frauenfeld)
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="glassmorphism p-8 rounded-lg mb-12">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="h-6 w-6 text-green-500" />
              <h2 className="text-xl font-medium">Kurzübersicht</h2>
            </div>
            <p className="text-muted-foreground">
              Diese Nutzungsbedingungen regeln die Geschäftsbeziehung zwischen Ihnen und 
              LocalSupport (Frauenfeld). Mit der Nutzung unserer Dienstleistungen akzeptieren Sie 
              diese Bedingungen. Bitte lesen Sie sie sorgfältig durch.
            </p>
          </div>
          
          <Accordion type="multiple" className="mb-8">
            <AccordionItem value="item-1" className="border bg-card rounded-lg mb-4">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">1. Geltungsbereich & Vertragspartner</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="prose prose-blue dark:prose-invert max-w-none">
                  <h3>1.1. Geltungsbereich</h3>
                  <p>
                    Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Geschäftsbeziehungen zwischen 
                    LocalSupport (Frauenfeld) und ihren Kunden. Massgebend ist jeweils die zum Zeitpunkt des Vertragsschlusses 
                    gültige Fassung.
                  </p>
                  
                  <h3>1.2. Vertragspartner</h3>
                  <p>
                    Der Vertrag kommt zustande mit LocalSupport (Frauenfeld), Bahnhofstrasse 123, 8500 Frauenfeld, Schweiz.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2" className="border bg-card rounded-lg mb-4">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">2. Leistungsumfang</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="prose prose-blue dark:prose-invert max-w-none">
                  <p>
                    Der Umfang der Leistungen bestimmt sich nach der jeweiligen Leistungsbeschreibung im Angebot, im Vertrag 
                    oder in der Auftragsbestätigung. LocalSupport (Frauenfeld) erbringt seine Dienstleistungen nach dem aktuellen 
                    Stand der Technik. Die Leistungen werden grundsätzlich zu den üblichen Geschäftszeiten erbracht, soweit 
                    nichts anderes vereinbart wurde.
                  </p>
                  
                  <h3>2.1 IT-Support und Beratung</h3>
                  <p>
                    LocalSupport (Frauenfeld) bietet IT-Supportleistungen und Beratungsdienstleistungen im Bereich der 
                    Informationstechnologie an. Diese umfassen unter anderem die Installation, Konfiguration und Wartung 
                    von Hardware und Software, die Behebung von Störungen und Problemen, die Unterstützung bei der Nutzung 
                    von IT-Systemen sowie die Beratung zu IT-Themen.
                  </p>
                  
                  <h3>2.2 Remote-Support</h3>
                  <p>
                    Bei Remote-Support-Leistungen erfolgt die Unterstützung durch Fernzugriff auf die IT-Systeme des Kunden. 
                    Der Kunde ist verpflichtet, die hierfür erforderlichen technischen Voraussetzungen zu schaffen und 
                    LocalSupport (Frauenfeld) den Zugriff auf seine Systeme zu ermöglichen.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                    <div className="bg-secondary rounded-md p-4 flex items-center gap-3">
                      <img src="/teamviewer-logo.svg" alt="TeamViewer Logo" className="h-10 w-10" />
                      <div>
                        <h4 className="text-sm font-medium">TeamViewer</h4>
                        <p className="text-xs text-muted-foreground">Sichere Fernwartung und Support</p>
                      </div>
                    </div>
                    <div className="bg-secondary rounded-md p-4 flex items-center gap-3">
                      <img src="/splashtop-logo.svg" alt="Splashtop Logo" className="h-10 w-10" />
                      <div>
                        <h4 className="text-sm font-medium">Splashtop</h4>
                        <p className="text-xs text-muted-foreground">Alternative Remote-Support-Lösung</p>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-3" className="border bg-card rounded-lg mb-4">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">3. Mitwirkungspflichten des Kunden</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="prose prose-blue dark:prose-invert max-w-none">
                  <p>
                    Der Kunde ist verpflichtet, die für die Leistungserbringung notwendigen Mitwirkungshandlungen vorzunehmen. 
                    Insbesondere hat er:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>alle für die Leistungserbringung notwendigen Informationen rechtzeitig zur Verfügung zu stellen,</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>bei Vor-Ort-Terminen den Zugang zu den entsprechenden Räumlichkeiten und Systemen zu gewährleisten,</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>bei Fernwartungen die Verbindung zum System entsprechend den Vorgaben von LocalSupport (Frauenfeld) herzustellen,</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>seine Daten regelmässig und anwendungsadäquat zu sichern und damit für den Fall eines Datenverlustes vorzusorgen.</span>
                    </li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-4" className="border bg-card rounded-lg mb-4">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">4. Vergütung und Zahlungsbedingungen</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="prose prose-blue dark:prose-invert max-w-none">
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
                </div>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-5" className="border bg-card rounded-lg mb-4">
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <span className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <span className="font-medium">5-8. Weitere Bestimmungen</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="prose prose-blue dark:prose-invert max-w-none">
                  <h3>5. Haftung</h3>
                  <p>
                    LocalSupport (Frauenfeld) haftet für Schäden, die vorsätzlich oder grob fahrlässig verursacht wurden. 
                    Bei leichter Fahrlässigkeit haftet LocalSupport (Frauenfeld) nur für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie für Schäden aus der Verletzung wesentlicher Vertragspflichten.
                  </p>
                  
                  <h3>6. Datenschutz und Geheimhaltung</h3>
                  <p>
                    LocalSupport (Frauenfeld) verpflichtet sich, die geltenden Datenschutzbestimmungen einzuhalten und 
                    vom Kunden überlassene Daten nur im Rahmen der Leistungserbringung zu nutzen. Weitere Informationen 
                    sind der Datenschutzerklärung zu entnehmen.
                  </p>
                  
                  <h3>7. Schlussbestimmungen</h3>
                  <p>
                    Änderungen und Ergänzungen dieser AGB bedürfen der Schriftform. Dies gilt auch für die Änderung dieser 
                    Schriftformklausel. Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, so wird die 
                    Wirksamkeit der übrigen Bestimmungen hiervon nicht berührt.
                  </p>
                  
                  <h3>8. Anwendbares Recht und Gerichtsstand</h3>
                  <p>
                    Es gilt das Recht der Schweizerischen Eidgenossenschaft. Gerichtsstand für alle Streitigkeiten aus oder im 
                    Zusammenhang mit diesem Vertrag ist Frauenfeld, sofern der Kunde Kaufmann ist oder keinen allgemeinen 
                    Gerichtsstand in der Schweiz hat.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
      
      <section className="py-6 px-6 md:px-12 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <p className="text-muted-foreground">Haben Sie Fragen zu unseren Nutzungsbedingungen?</p>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Unser Team steht Ihnen gerne zur Verfügung, um Ihre Fragen zu beantworten.
          </p>
          <p className="text-sm text-muted-foreground">
            Stand: 01.05.2025
          </p>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUse;
