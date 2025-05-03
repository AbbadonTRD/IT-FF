
import React, { useEffect } from "react";
import { Monitor, Shield, Cpu, Laptop, Server, Code, Wrench, HardDrive, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionDivider from "@/components/SectionDivider";

const Services = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const mainServices = [
    {
      id: "it-support",
      icon: <Monitor size={32} />,
      title: "IT Support",
      description: "Umfassender IT-Support für Unternehmen und Privatpersonen. Wir beheben Hardware-Probleme, Software-Probleme und bieten allgemeine Fehlersuche, um Ihre Technologie reibungslos am Laufen zu halten.",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80",
      features: [
        "Hardware-Diagnose und Reparatur",
        "Software-Fehlerbehebung",
        "Systemoptimierung",
        "Datenwiederherstellung",
        "Viren- und Malware-Entfernung",
        "Fernwartungsoptionen verfügbar"
      ]
    },
    {
      id: "networking",
      icon: <Shield size={32} />,
      title: "Netzwerklösungen",
      description: "Einrichtung, Wartung und Fehlerbehebung von Heim- und Unternehmensnetzwerken. Von einfacher WLAN-Optimierung bis hin zu komplexen Unternehmensnetzwerken sorgen wir für zuverlässige und sichere Konnektivität.",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80",
      features: [
        "WLAN-Installation und Optimierung",
        "Netzwerksicherheitsbewertung",
        "Router- und Switch-Konfiguration",
        "VPN-Einrichtung",
        "Netzwerk-Fehlerbehebung",
        "Strukturierte Verkabelungslösungen"
      ]
    },
    {
      id: "pc-building",
      icon: <Cpu size={32} />,
      title: "Individueller PC-Bau",
      description: "Massgeschneiderte Computer, die auf Ihre spezifischen Bedürfnisse zugeschnitten sind. Egal, ob Sie einen High-End-Gaming-PC, eine Workstation für professionelle Anwendungen oder einen zuverlässigen Bürocomputer benötigen, wir bauen ihn nach Ihren Vorgaben.",
      image: "https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&q=80",
      features: [
        "Individuelle Builds für jeden Zweck",
        "Beratung zur Komponentenauswahl",
        "Leistungsoptimierung",
        "Kühllösungen",
        "Übertaktungsservices",
        "Fortlaufender Support und Wartung"
      ]
    }
  ];

  const additionalServices = [
    {
      icon: <Server size={24} />,
      title: "Server-Management",
      description: "Einrichtung und Wartung von Unternehmensservern."
    },
    {
      icon: <Code size={24} />,
      title: "Softwareentwicklung",
      description: "Kleinere Massgeschneiderte Softwarelösungen für Unternehmen. In Partnerschaft mit LT&M"
    },
    {
      icon: <HardDrive size={24} />,
      title: "Datensicherung & -wiederherstellung",
      description: "Sichere Backup-Systeme und Datenwiederherstellungsdienste."
    },
    {
      icon: <Wrench size={24} />,
      title: "Technische Beratung",
      description: "Expertenberatung zu Technologieentscheidungen."
    },
    {
      icon: <Laptop size={24} />,
      title: "Business IT-Lösungen",
      description: "Umfassendes IT-Management für Unternehmen wie All in One CRM's. In Partnerschaft mit LT&M"
    },
    {
      icon: <Shield size={24} />,
      title: "Cybersicherheit",
      description: "Schutz vor digitalen Bedrohungen und Sicherheitslücken. In Partnerschaft mit LT&M"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-secondary/50 py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Unsere Dienstleistungen</h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Professioneller IT-Support und Dienstleistungen für Unternehmen und Privatpersonen. Von technischem Support über individuellen PC-Bau und Netzwerklösungen bis hin zu weiteren Dienstleistungen.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 btn-glow animate-fade-in animation-delay-200"
            >
              Support erhalten
              <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <SectionDivider position="bottom" />

      {/* Main Services */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-2">Was wir anbieten</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Umfassende IT-Lösungen für all Ihre Technologiebedürfnisse
            </p>
          </div>
          
          {mainServices.map((service, index) => (
            <div 
              key={service.id}
              id={service.id}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 mb-20 last:mb-0 animate-fade-in`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-full lg:w-1/2">
                <div className="glassmorphism p-1 rounded-2xl h-full">
                  <div className="relative w-full h-full overflow-hidden rounded-xl">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="object-cover w-full h-full aspect-video lg:aspect-auto transition-transform duration-10000 hover:scale-110"
                    />
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="text-blue-600 dark:text-blue-400 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <div className="bg-secondary/50 rounded-xl p-6">
                  <h4 className="text-lg font-medium text-foreground mb-4">Das ist inklusive:</h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="text-blue-600 dark:text-blue-400 mt-1 mr-2">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.66675 10.1148L12.7947 3.98608L13.7381 4.92875L6.66675 12.0001L2.42675 7.76008L3.36941 6.81741L6.66675 10.1148Z" fill="currentColor" />
                          </svg>
                        </div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Section Divider - Top of Additional Services */}
      <SectionDivider position="top" />
      
      {/* Additional Services */}
      <section className="py-20 px-6 md:px-12 bg-secondary/50" style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm -z-10 rounded-xl"></div>
          <div className="text-center mb-16 p-6">
            <h2 className="text-3xl font-bold text-foreground mb-2">Zusätzliche Dienstleistungen</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Spezialisierte IT-Lösungen für Ihre spezifischen Anforderungen
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
            {additionalServices.map((service, index) => (
              <div 
                key={index}
                className="glassmorphism p-6 card-hover animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-medium text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Section Divider - Bottom of Additional Services */}
      <SectionDivider position="bottom" />
      
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Benötigen Sie technische Hilfe?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Unser Team erfahrener IT-Experten ist bereit, Ihre technischen Probleme schnell und effizient zu lösen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow"
              >
                Kontaktieren Sie uns
                <MoveRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/references"
                className="bg-transparent border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center"
              >
                Unsere Referenzen ansehen
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
