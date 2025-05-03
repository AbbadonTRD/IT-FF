
import React, { useEffect } from 'react';
import { Shield, Book, AlertCircle } from 'lucide-react';
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/20 dark:to-blue-900/10 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2 animate-fade-in">Datenschutzerklärung</h1>
            </div>
            <p className="text-lg text-muted-foreground">
              Informationen zum Umgang mit Ihren persönlichen Daten bei LocalSupport (Frauenfeld)
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="glassmorphism p-8 rounded-lg mb-12">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="h-6 w-6 text-amber-500" />
              <h2 className="text-xl font-medium">Zusammenfassung</h2>
            </div>
            <p className="text-muted-foreground">
              Diese Datenschutzerklärung informiert Sie darüber, wie LocalSupport (Frauenfeld) Ihre 
              personenbezogenen Daten erfasst, verarbeitet und schützt. Wir nehmen den Schutz 
              Ihrer Daten sehr ernst und behandeln diese gemäss den geltenden Datenschutzgesetzen.
            </p>
          </div>
          
          <Tabs defaultValue="overview" className="mb-8">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="overview">Überblick</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="rights">Ihre Rechte</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="prose prose-blue dark:prose-invert max-w-none">
              <h2 className="text-2xl font-semibold border-b pb-2 mb-4">1. Datenschutz auf einen Blick</h2>
              <h3>Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten 
                passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie 
                persönlich identifiziert werden können.
              </p>

              <h3>Datenerfassung auf dieser Website</h3>
              <h4>Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h4>
              <p>
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten 
                können Sie dem Impressum dieser Website entnehmen.
              </p>
              
              <h4>Wie erfassen wir Ihre Daten?</h4>
              <p>
                Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich 
                z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
              </p>
              <p>
                Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind 
                vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs). 
                Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.
              </p>
            </TabsContent>
            
            <TabsContent value="details" className="prose prose-blue dark:prose-invert max-w-none">
              <h2 className="text-2xl font-semibold border-b pb-2 mb-4">2. Allgemeine Hinweise und Pflichtinformationen</h2>
              <h3>Datenschutz</h3>
              <p>
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre 
                personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie 
                dieser Datenschutzerklärung.
              </p>
              <p>
                Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. Personenbezogene 
                Daten sind Daten, mit denen Sie persönlich identifiziert werden können. Die vorliegende Datenschutzerklärung 
                erläutert, welche Daten wir erheben und wofür wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck 
                das geschieht.
              </p>
              <p>
                Wir weisen darauf hin, dass die Datenübertragung im Internet (z.B. bei der Kommunikation per E-Mail) 
                Sicherheitslücken aufweisen kann. Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist nicht 
                möglich.
              </p>
              
              <h3>Hinweis zur verantwortlichen Stelle</h3>
              <p>
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
              </p>
              <div className="bg-card p-4 rounded-md">
                <p>
                  <strong>LocalSupport (Frauenfeld)</strong><br />
                  Bahnhofstrasse 123<br />
                  8500 Frauenfeld<br />
                  Schweiz
                </p>
                <p>
                  Telefon: +41 123 456 7890<br />
                  E-Mail: info@localsupport.ch
                </p>
              </div>
              <p>
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen 
                über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z.B. Namen, E-Mail-Adressen o. Ä.) 
                entscheidet.
              </p>
            </TabsContent>
            
            <TabsContent value="rights" className="prose prose-blue dark:prose-invert max-w-none">
              <h2 className="text-2xl font-semibold border-b pb-2 mb-4">3. Ihre Rechte als Nutzer</h2>
              <h4>Welche Rechte haben Sie bezüglich Ihrer Daten?</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-secondary/30 p-4 rounded-md">
                  <h5 className="font-medium text-foreground">Auskunftsrecht</h5>
                  <p className="text-muted-foreground text-sm">Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten.</p>
                </div>
                <div className="bg-secondary/30 p-4 rounded-md">
                  <h5 className="font-medium text-foreground">Berichtigungsrecht</h5>
                  <p className="text-muted-foreground text-sm">Sie haben das Recht, die Berichtigung unrichtiger personenbezogener Daten zu verlangen.</p>
                </div>
                <div className="bg-secondary/30 p-4 rounded-md">
                  <h5 className="font-medium text-foreground">Löschungsrecht</h5>
                  <p className="text-muted-foreground text-sm">Sie haben das Recht, die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.</p>
                </div>
                <div className="bg-secondary/30 p-4 rounded-md">
                  <h5 className="font-medium text-foreground">Beschwerderecht</h5>
                  <p className="text-muted-foreground text-sm">Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen die DSGVO verstösst.</p>
                </div>
              </div>
              
              <h3>3. Datenerfassung auf dieser Website</h3>
              <h4>Cookies</h4>
              <p>
                Die Internetseiten verwenden teilweise so genannte Cookies. Cookies richten auf Ihrem Rechner keinen 
                Schaden an und enthalten keine Viren. Cookies dienen dazu, unser Angebot nutzerfreundlicher, effektiver 
                und sicherer zu machen. Cookies sind kleine Textdateien, die auf Ihrem Rechner abgelegt werden und die Ihr 
                Browser speichert.
              </p>
              <p>
                Die meisten der von uns verwendeten Cookies sind so genannte "Session-Cookies". Sie werden nach Ende Ihres 
                Besuchs automatisch gelöscht. Andere Cookies bleiben auf Ihrem Endgerät gespeichert bis Sie diese löschen. 
                Diese Cookies ermöglichen es uns, Ihren Browser beim nächsten Besuch wiederzuerkennen.
              </p>
              <p>
                Sie können Ihren Browser so einstellen, dass Sie über das Setzen von Cookies informiert werden und Cookies 
                nur im Einzelfall erlauben, die Annahme von Cookies für bestimmte Fälle oder generell ausschliessen sowie 
                das automatische Löschen der Cookies beim Schliessen des Browser aktivieren. Bei der Deaktivierung von 
                Cookies kann die Funktionalität dieser Website eingeschränkt sein.
              </p>
            </TabsContent>
          </Tabs>
        </div>
      </section>
      
      <section className="py-6 px-6 md:px-12 bg-secondary/30">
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
