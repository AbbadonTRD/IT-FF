import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { MoveRight, Users } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

const teamMembers = [
  { label: "Mitgruender 1" },
  { label: "Mitgruender 2" },
];

const Team = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28">
      {/* Hero Section */}
      <section className="bg-[hsl(var(--section-divider))] transition-colors duration-500 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">
              Lernen Sie unser Team kennen
            </h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Hinter IT-Frauenfeld stehen erfahrene Spezialisten, die mit
              Leidenschaft und Fachwissen für Ihre IT da sind. Lernen Sie die
              Menschen kennen, die Ihre technischen Herausforderungen lösen.
            </p>
          </div>
        </div>
      </section>

      <SectionDivider position="bottom" />

      {/* Team Section */}
      <section className="py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="glassmorphism p-6 md:p-8 text-center flex flex-col items-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6">
                  <div className="h-40 w-40 rounded-full border-4 border-blue-500/20 shadow-lg bg-blue-600/20 flex items-center justify-center">
                    <Users className="h-16 w-16 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-1">
                  {member.label}
                </h2>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Bereit für professionelle IT-Unterstützung?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Lernen Sie uns persönlich kennen. Lassen Sie uns besprechen, wie
              wir Ihre IT-Anforderungen optimal erfüllen können.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 btn-glow"
            >
              Beratungstermin vereinbaren
              <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
