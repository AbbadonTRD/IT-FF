
import React, { useEffect } from 'react';
import { FileText, CheckCircle, Info, HelpCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

const TermsOfUse = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-[hsl(var(--secondary))] py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <FileText className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 animate-fade-in">Nutzungsbedingungen</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Allgemeine Geschäftsbedingungen für die Nutzung der Dienstleistungen von IT-Frauenfeld
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 md:px-12 overflow-x-hidden">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 rounded-lg mb-12 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
              <h2 className="text-xl font-medium">Kurzübersicht</h2>
            </div>
            <p className="text-muted-foreground">
              Diese Nutzungsbedingungen regeln die Geschäftsbeziehung zwischen Ihnen und 
              IT-Frauenfeld. Mit der Nutzung unserer Dienstleistungen akzeptieren Sie 
              diese Bedingungen. Bitte lesen Sie sie sorgfältig durch.
            </p>
          </Card>
          
          <div className="border rounded-md">
            <ScrollArea className="h-[600px] w-full rounded-md overflow-hidden">
              <div className="p-4">
                <Accordion type="multiple" className="mb-8">
                  <AccordionItem value="item-1" className="border bg-card rounded-lg mb-4">
                    <AccordionTrigger className="px-4 py-3 hover:no-underline">
                      <span className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="font-medium">1. Geltungsbereich & Vertragspartner</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-4">
                        <h3 className="text-xl font-medium">1.1. Geltungsbereich</h3>
                        <p className="text-muted-foreground">
                          Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Geschäftsbeziehungen zwischen 
                          IT-Frauenfeld und ihren Kunden. Massgebend ist jeweils die zum Zeitpunkt des Vertragsschlusses 
                          gültige Fassung.
                        </p>
                        
                        <h3 className="text-xl font-medium mt-4">1.2. Vertragspartner</h3>
                        <p className="text-muted-foreground">
                          Der Vertrag kommt zustande mit IT-Frauenfeld, Ziegeleistrasse 18, 8500 Frauenfeld, Schweiz.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-2" className="border bg-card rounded-lg mb-4">
                    <AccordionTrigger className="px-4 py-3 hover:no-underline">
                      <span className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="font-medium">2. Leistungsumfang</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-4">
                        <p className="text-muted-foreground break-words">
                          Der Umfang der Leistungen bestimmt sich nach der jeweiligen Leistungsbeschreibung im Angebot, im Vertrag 
                          oder in der Auftragsbestätigung. IT-Frauenfeld erbringt seine Dienstleistungen nach dem aktuellen 
                          Stand der Technik. Die Leistungen werden grundsätzlich zu den üblichen Geschäftszeiten erbracht, soweit 
                          nichts anderes vereinbart wurde.
                        </p>
                        
                        <h3 className="text-xl font-medium mt-4">2.1 IT-Support und Beratung</h3>
                        <p className="text-muted-foreground break-words">
                          IT-Frauenfeld bietet IT-Supportleistungen und Beratungsdienstleistungen im Bereich der 
                          Informationstechnologie an. Diese umfassen unter anderem die Installation, Konfiguration und Wartung 
                          von Hardware und Software, die Behebung von Störungen und Problemen, die Unterstützung bei der Nutzung 
                          von IT-Systemen sowie die Beratung zu IT-Themen.
                        </p>
                        
                        <h3 className="text-xl font-medium mt-4">2.2 Remote-Support</h3>
                        <p className="text-muted-foreground break-words">
                          Bei Remote-Support-Leistungen erfolgt die Unterstützung durch Fernzugriff auf die IT-Systeme des Kunden. 
                          Der Kunde ist verpflichtet, die hierfür erforderlichen technischen Voraussetzungen zu schaffen und 
                          IT-Frauenfeld den Zugriff auf seine Systeme zu ermöglichen.
                        </p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                          <Card className="p-4 flex items-center gap-3">
                            <img src="/teamviewer-logo.svg" alt="TeamViewer Logo" className="h-10 w-10" />
                            <div>
                              <h4 className="text-sm font-medium">TeamViewer</h4>
                              <p className="text-xs text-muted-foreground">Sichere Fernwartung und Support</p>
                            </div>
                          </Card>
                          <Card className="p-4 flex items-center gap-3">
                            <img src="/splashtop-logo.svg" alt="Splashtop Logo" className="h-10 w-10" />
                            <div>
                              <h4 className="text-sm font-medium">Splashtop</h4>
                              <p className="text-xs text-muted-foreground">Alternative Remote-Support-Lösung</p>
                            </div>
                          </Card>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-3" className="border bg-card rounded-lg mb-4">
                    <AccordionTrigger className="px-4 py-3 hover:no-underline">
                      <span className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="font-medium">3. Mitwirkungspflichten des Kunden</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-4">
                        <p className="text-muted-foreground break-words">
                          Der Kunde ist verpflichtet, die für die Leistungserbringung notwendigen Mitwirkungshandlungen vorzunehmen. 
                          Insbesondere hat er:
                        </p>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">alle für die Leistungserbringung notwendigen Informationen rechtzeitig zur Verfügung zu stellen,</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">bei Vor-Ort-Terminen den Zugang zu den entsprechenden Räumlichkeiten und Systemen zu gewährleisten,</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">bei Fernwartungen die Verbindung zum System entsprechend den Vorgaben von IT-Frauenfeld herzustellen,</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">seine Daten regelmässig und anwendungsadäquat zu sichern und damit für den Fall eines Datenverlustes vorzusorgen.</span>
                          </li>
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-4" className="border bg-card rounded-lg mb-4">
                    <AccordionTrigger className="px-4 py-3 hover:no-underline">
                      <span className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="font-medium">4. Vergütung und Zahlungsbedingungen</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-4">
                        <p className="text-muted-foreground break-words">
                          Sofern keine anderen schriftlichen Vereinbarungen getroffen wurden, erfolgt die Vergütung der 
                          Leistungen nach Aufwand zu den zum Zeitpunkt der Leistungserbringung gültigen Preisen von 
                          IT-Frauenfeld. Die Abrechnung erfolgt in der Regel monatlich nachträglich.
                        </p>
                        <p className="text-muted-foreground break-words">
                          Rechnungen sind ohne Abzug innerhalb von 14 Tagen ab Rechnungsdatum zur Zahlung fällig. 
                          Skonto wird nicht gewährt.
                        </p>
                        <p className="text-muted-foreground break-words">
                          Bei Zahlungsverzug ist IT-Frauenfeld berechtigt, Verzugszinsen in gesetzlicher Höhe zu verlangen.
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  
                  <AccordionItem value="item-5" className="border bg-card rounded-lg mb-4">
                    <AccordionTrigger className="px-4 py-3 hover:no-underline">
                      <span className="flex items-center gap-2">
                        <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                        <span className="font-medium">5-8. Weitere Bestimmungen</span>
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-medium mb-2">5. Haftung</h3>
                          <p className="text-muted-foreground break-words">
                            IT-Frauenfeld haftet für Schäden, die vorsätzlich oder grob fahrlässig verursacht wurden. 
                            Bei leichter Fahrlässigkeit haftet IT-Frauenfeld nur für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie für Schäden aus der Verletzung wesentlicher Vertragspflichten.
                          </p>
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-medium mb-2">6. Datenschutz und Geheimhaltung</h3>
                          <p className="text-muted-foreground break-words">
                            IT-Frauenfeld verpflichtet sich, die geltenden Datenschutzbestimmungen einzuhalten und 
                            vom Kunden überlassene Daten nur im Rahmen der Leistungserbringung zu nutzen. Weitere Informationen 
                            sind der Datenschutzerklärung zu entnehmen.
                          </p>
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-medium mb-2">7. Schlussbestimmungen</h3>
                          <p className="text-muted-foreground break-words">
                            Änderungen und Ergänzungen dieser AGB bedürfen der Schriftform. Dies gilt auch für die Änderung dieser 
                            Schriftformklausel. Sollten einzelne Bestimmungen dieser AGB unwirksam sein oder werden, so wird die 
                            Wirksamkeit der übrigen Bestimmungen hiervon nicht berührt.
                          </p>
                        </div>
                        
                        <div>
                          <h3 className="text-xl font-medium mb-2">8. Anwendbares Recht und Gerichtsstand</h3>
                          <p className="text-muted-foreground break-words">
                            Es gilt das Recht der Schweizerischen Eidgenossenschaft. Gerichtsstand für alle Streitigkeiten aus oder im 
                            Zusammenhang mit diesem Vertrag ist Frauenfeld, sofern der Kunde Kaufmann ist oder keinen allgemeinen 
                            Gerichtsstand in der Schweiz hat.
                          </p>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </ScrollArea>
          </div>
        </div>
      </section>
      
      <section className="py-6 px-6 md:px-12 bg-[hsl(var(--secondary))]">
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
