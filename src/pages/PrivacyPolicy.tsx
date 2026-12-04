
import React, { useEffect } from 'react';
import { Shield, Book, AlertCircle } from 'lucide-react';
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import SectionDivider from "@/components/SectionDivider";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28">
      <section className="bg-[hsl(var(--section-divider))] transition-colors duration-500 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 animate-fade-in">Datenschutzerklärung</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Informationen zum Umgang mit Ihren persönlichen Daten bei IT-Frauenfeld
            </p>
          </div>
        </div>
      </section>

      <SectionDivider position="bottom" />

      <section className="py-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 rounded-lg mb-12 shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="h-6 w-6 text-amber-500 flex-shrink-0" />
              <h2 className="text-xl font-medium">Zusammenfassung</h2>
            </div>
            <p className="text-muted-foreground">
              Diese Datenschutzerklärung informiert Sie darüber, wie IT-Frauenfeld Ihre 
              personenbezogenen Daten erfasst, verarbeitet und schützt. Wir nehmen den Schutz 
              Ihrer Daten sehr ernst und behandeln diese gemäss den geltenden Datenschutzgesetzen.
            </p>
          </Card>
          
          <Tabs defaultValue="overview" className="mb-8">
            <TabsList className="flex w-full h-auto mb-6 overflow-x-auto">
              <TabsTrigger value="overview">Überblick</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="rights">Ihre Rechte</TabsTrigger>
            </TabsList>
            
            <div className="border rounded-md p-4">
              <TabsContent value="overview" className="mt-0">
                <div className="space-y-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="section1" className="border-b">
                      <AccordionTrigger className="text-2xl font-semibold hover:no-underline py-4">
                        1. Datenschutz auf einen Blick
                      </AccordionTrigger>
                      <AccordionContent className="pt-2 pb-4">
                        <h3 className="text-xl font-medium mt-2 mb-3">Allgemeine Hinweise</h3>
                        <p className="text-muted-foreground mb-4">
                          Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten 
                          passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie 
                          persönlich identifiziert werden können.
                        </p>

                        <h3 className="text-xl font-medium mt-4 mb-3">Datenerfassung auf dieser Website</h3>
                        <h4 className="text-lg font-medium mt-4 mb-2">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h4>
                        <p className="text-muted-foreground mb-4">
                          Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten 
                          können Sie dem Impressum dieser Website entnehmen.
                        </p>
                        
                        <h4 className="text-lg font-medium mt-4 mb-2">Wie erfassen wir Ihre Daten?</h4>
                        <p className="text-muted-foreground mb-4">
                          Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich 
                          z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind 
                          vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). 
                          Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </TabsContent>
              
              <TabsContent value="details" className="mt-0">
                <div className="space-y-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="section1" className="border-b">
                      <AccordionTrigger className="text-2xl font-semibold hover:no-underline py-4">
                        2. Allgemeine Hinweise und Pflichtinformationen
                      </AccordionTrigger>
                      <AccordionContent className="pt-2 pb-4">
                        <h3 className="text-xl font-medium mt-2 mb-3">Datenschutz</h3>
                        <p className="text-muted-foreground mb-4">
                          Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre 
                          personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie 
                          dieser Datenschutzerklärung.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene 
                          Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung 
                          erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck 
                          das geschieht.
                        </p>
                        <p className="text-muted-foreground mb-4">
                          Wir weisen darauf hin, dass die Datenübertragung im Internet (z.B. bei der Kommunikation per E-Mail) 
                          Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht 
                          möglich.
                        </p>
                        
                        <h3 className="text-xl font-medium mt-4 mb-3">Hinweis zur verantwortlichen Stelle</h3>
                        <p className="text-muted-foreground mb-4">
                          Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
                        </p>
                        <Card className="p-4 mb-4">
                          <p className="mb-2">
                            <strong>IT-Frauenfeld</strong><br />
                            Ziegeleistrasse 18<br />
                            8500 Frauenfeld<br />
                            Schweiz
                          </p>
                          <p>
                            Telefon: +052 720 56 70<br />
                            E-Mail: support@it-frauenfeld.ch
                          </p>
                        </Card>
                        <p className="text-muted-foreground mb-4">
                          Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen 
                          über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z.B. Namen, E-Mail-Adressen o. Ä.) 
                          entscheidet.
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </TabsContent>
              
              <TabsContent value="rights" className="mt-0">
                <div className="space-y-6">
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="section1" className="border-b">
                      <AccordionTrigger className="text-2xl font-semibold hover:no-underline py-4">
                        3. Ihre Rechte als Nutzer
                      </AccordionTrigger>
                      <AccordionContent className="pt-2 pb-4">
                        <h4 className="text-lg font-medium mt-2 mb-4">Welche Rechte haben Sie bezüglich Ihrer Daten?</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <Card className="p-4">
                            <h5 className="font-medium text-foreground mb-2">Auskunftsrecht</h5>
                            <p className="text-sm text-muted-foreground">Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten.</p>
                          </Card>
                          <Card className="p-4">
                            <h5 className="font-medium text-foreground mb-2">Berichtigungsrecht</h5>
                            <p className="text-sm text-muted-foreground">Sie haben das Recht, die Berichtigung unrichtiger personenbezogener Daten zu verlangen.</p>
                          </Card>
                          <Card className="p-4">
                            <h5 className="font-medium text-foreground mb-2">Löschungsrecht</h5>
                            <p className="text-sm text-muted-foreground">Sie haben das Recht, die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.</p>
                          </Card>
                          <Card className="p-4">
                            <h5 className="font-medium text-foreground mb-2">Beschwerderecht</h5>
                            <p className="text-sm text-muted-foreground">Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen die DSGVO verstösst.</p>
                          </Card>
                        </div>
                        
                        <h3 className="text-xl font-medium mt-4 mb-3">Cookies</h3>
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="cookies" className="border-b">
                            <AccordionTrigger className="text-lg font-medium py-3 hover:no-underline">
                              Informationen zu Cookies
                            </AccordionTrigger>
                            <AccordionContent className="pt-2 pb-4">
                              <p className="text-muted-foreground mb-4 break-words">
                                Die Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen 
                                Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver 
                                und sicherer zu machen. Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr 
                                Browser speichert.
                              </p>
                              <p className="text-muted-foreground mb-4 break-words">
                                Die meisten der von uns verwendeten Cookies sind so genannte "Session-Cookies". Sie werden nach Ende Ihres 
                                Besuchs automatisch gelöscht. Andere Cookies bleiben auf Ihrem Endgerät gespeichert bis Sie diese löschen. 
                                Diese Cookies ermöglichen es uns, Ihren Browser beim nächsten Besuch wiederzuerkennen.
                              </p>
                              <p className="text-muted-foreground mb-4 break-words">
                                Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies 
                                nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder generell ausschliessen sowie 
                                das automatische Löschen der Cookies beim Schliessen des Browser aktivieren. Bei der Deaktivierung von 
                                Cookies kann die Funktionalität dieser Website eingeschränkt sein.
                              </p>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

      <section className="pt-0 pb-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Book className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <p className="text-muted-foreground">Stand: 01.05.2025</p>
          </div>
          <p className="text-sm text-muted-foreground">
            Bei Fragen zu dieser Datenschutzerklärung können Sie uns jederzeit kontaktieren.
          </p>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
