import React, { useEffect } from "react";
import MeetergoEmbed from "@/components/MeetergoEmbed";
import {
  Clock,
  CheckCircle,
  Headphones,
  MoveRight,
  Mail,
  Phone,
  Calendar,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionDivider from "@/components/SectionDivider";

const Booking = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const bookingSteps = [
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Datum & Uhrzeit wählen",
      description:
        "Wählen Sie Ihren bevorzugten Termin aus unserem Verfügbarkeitskalender.",
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Beschreiben Sie Ihr Problem",
      description:
        "Teilen Sie uns Details zu Ihrem IT-Problem oder Anforderungen mit.",
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "Beratungsgespräch",
      description:
        "Unser Team wird Sie kontaktieren, um Ihre Bedürfnisse im Detail zu besprechen.",
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Bestätigung",
      description:
        "Erhalten Sie Ihre Buchungsbestätigung und bereiten Sie sich auf einen erfolgreichen IT-Support vor.",
    },
  ];

  return (
    <div className="pt-28">
      {/* Hero Section */}
      <section className="bg-[hsl(var(--section-divider))] transition-colors duration-500 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
              Termin buchen
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Bereit, Ihre IT-Probleme zu lösen? Nutzen Sie unseren einfachen
              Buchungsprozess, um Ihren Termin zu sichern.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider position="bottom" />

      {/* Booking Process */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              So funktioniert die Buchung
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Unser einfacher Vier-Schritte-Prozess macht die Buchung unserer
              Dienste einfach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bookingSteps.map((step, index) => (
              <div
                key={index}
                className="glassmorphism p-6 text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4 flex justify-center">
                  {step.icon}
                </div>
                <h3 className="text-xl font-medium text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>

                {index < bookingSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 text-blue-600 dark:text-blue-400/50">
                    <MoveRight size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add Section Divider before Booking Calendar */}
      <SectionDivider position="top" />

      {/* Booking Calendar */}
      <section className="py-16 px-6 md:px-12 bg-[hsl(var(--section-divider))] transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Service-Typ & Termin wählen
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wählen Sie zwischen Vor-Ort-Service oder Remote-Support und buchen
              Sie einen passenden Termin
            </p>
          </div>

          <MeetergoEmbed />
        </div>
      </section>

      {/* Add Section Divider after Booking Calendar */}
      <SectionDivider position="bottom" />

      {/* FAQ Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Häufig gestellte Fragen
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Häufige Fragen zu unserem Buchungsprozess und unseren
              Dienstleistungen
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "Wie weit im Voraus sollte ich buchen?",
                answer:
                  "Wir empfehlen, mindestens 1-2 Wochen im Voraus zu buchen für Standard-IT-Probleme und 2-3 Wochen für umfangreiche Projekte oder in der Hochsaison.",
              },
              {
                question:
                  "Ist eine Anzahlung erforderlich, um eine Buchung zu sichern?",
                answer:
                  "Nein, für IT-Support-Termine ist keine Anzahlung erforderlich. Die Abrechnung erfolgt nach dem Einsatz.",
              },
              {
                question:
                  "Was passiert nach der Übermittlung meiner Buchungsanfrage?",
                answer:
                  "Unser Team prüft Ihre Anfrage und kontaktiert Sie innerhalb von 24-48 Stunden, um Details zu besprechen und einen individuellen Kostenvoranschlag zu erstellen.",
              },
              {
                question: "Stellen Sie alle notwendigen Geräte bereit?",
                answer:
                  "Ja, wir bringen alle notwendigen Werkzeuge und Diagnoseausrüstung mit. Spezielle Hardware für Ersatzteile wird nach Absprache organisiert.",
              },
              {
                question: "Kann ich meine Buchung nach der Bestätigung ändern?",
                answer:
                  "Ja, Änderungen können bis zu 24 Stunden vor Ihrem Termin vorgenommen werden, abhängig von der Verfügbarkeit.",
              },
              {
                question: "Wie sieht Ihre Stornierungspolitik aus?",
                answer:
                  "Stornierungen bis 24 Stunden vor dem Termin sind kostenfrei. Bei kurzfristigeren Absagen können Bearbeitungsgebühren anfallen.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="glassmorphism p-6 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="text-xl font-medium text-foreground mb-2">
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add Section Divider before Contact Section */}
      <SectionDivider position="top" />

      {/* Direct Contact */}
      <section className="py-16 px-6 md:px-12 bg-[hsl(var(--section-divider))] transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="glassmorphism p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Möchten Sie direkt mit uns sprechen?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Wenn Sie spezifische Fragen haben oder Ihre Anforderungen
                  lieber telefonisch besprechen möchten, steht Ihnen unser Team
                  zur Verfügung.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="text-foreground">+41 123 456 789</span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="text-foreground">
                      support@it-frauenfeld.ch
                    </span>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                    <span className="text-foreground">
                      Mo-Fr: 9-18 Uhr | Sa: 10-14 Uhr
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600/20 p-3 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-1">
                      Notfall-Support
                    </h3>
                    <p className="text-muted-foreground">
                      24/7 Support-Hotline für bestehende Kunden
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600/20 p-3 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-1">
                      Individuelle Pakete
                    </h3>
                    <p className="text-muted-foreground">
                      Sprechen Sie mit unserem Team über maßgeschneiderte
                      Lösungen
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-600/20 p-3 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-1">
                      Vor-Ort-Besuche
                    </h3>
                    <p className="text-muted-foreground">
                      Fordern Sie eine Standortbewertung vor Ihrem Termin an
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider position="bottom" />
    </div>
  );
};

export default Booking;
