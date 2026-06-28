import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Linkedin, MoveRight } from "lucide-react";
import SectionDivider from "@/components/SectionDivider";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  imageSrc: string;
  email?: string;
  phone?: string;
  linkedin?: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Tiago Cevallos de Carvalho",
    role: "Gründer lt&m · Developer Digital Business",
    bio: "Tiago ist Gründer von lt&m (Leading Technologies – Media) und bringt Erfahrung in Webentwicklung, digitalem Business und Marketing mit. Seine Ausbildung zum Developer Digital Business absolviert er bei Swisscom, wo er in agilen Teams, im Bereich Cybersecurity, Transformationsprojekten und im Projektmanagement tätig ist. Für IT-Frauenfeld verbindet er technisches Know-how mit modernen, massgeschneiderten Lösungen.",
    imageSrc: "/team/tiago-cevallos.png",
    email: "support@it-frauenfeld.ch",
    phone: "+41 52 720 56 70",
    linkedin:
      "https://www.linkedin.com/in/tiago-cevallos-de-carvalho-13783a271/",
  },
  {
    name: "Mohamed El-Saidi",
    role: "Gründer IT-Frauenfeld · System Engineer",
    bio: "Mohamed ist System Engineer bei der neobix AG und hat seine Ausbildung zum Betriebsinformatiker EFZ bei der Baudmer Group in Frauenfeld abgeschlossen. Sein Schwerpunkt liegt auf IT-Infrastruktur und Virtualisierung (VMware vSphere und ESXi). Bei IT-Frauenfeld sorgt er für stabile Systeme und kompetenten technischen Support.",
    imageSrc: "/team/mohamed-el-saidi.png",
    email: "support@it-frauenfeld.ch",
    phone: "+41 52 720 56 70",
    linkedin: "https://www.linkedin.com/in/mohamed-el-saidi/",
  },
];

const Team = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-[hsl(var(--section-divider))] transition-none py-16 px-6 md:px-12">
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
                  <img
                    src={member.imageSrc}
                    alt={member.name}
                    className="h-40 w-40 rounded-full object-cover border-4 border-blue-500/20 shadow-lg"
                  />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-1">
                  {member.name}
                </h2>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-muted-foreground mb-6">{member.bio}</p>

                <div className="flex items-center gap-4 mt-auto">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      aria-label={`E-Mail an ${member.name}`}
                    >
                      <Mail size={20} />
                    </a>
                  )}
                  {member.phone && (
                    <a
                      href={`tel:${member.phone.replace(/\s+/g, "")}`}
                      className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      aria-label={`${member.name} anrufen`}
                    >
                      <Phone size={20} />
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      aria-label={`${member.name} auf LinkedIn`}
                    >
                      <Linkedin size={20} />
                    </a>
                  )}
                </div>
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
