
import React, { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import { Link } from "react-router-dom";
import { Monitor, Shield, Cpu, Laptop, MoveRight, CalendarDays } from "lucide-react";
import { FadeIn, ScaleIn } from "@/components/ui/animated-element";
import SectionDivider from "@/components/SectionDivider";

const Index = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredServices = [
    {
      title: "IT Support",
      description: "Umfassende IT-Support-Dienste für Unternehmen und Privatpersonen. Hardware, Software und Netzwerk-Fehlerbehebung.",
      icon: <Monitor size={24} />,
      imageSrc: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80",
      link: "/services#it-support"
    },
    {
      title: "Netzwerklösungen",
      description: "Einrichtung, Wartung und Fehlerbehebung von Heim- und Unternehmensnetzwerken. WLAN-Optimierung und Sicherheit.",
      icon: <Shield size={24} />,
      imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80",
      link: "/services#networking"
    },
    {
      title: "PC-Konfiguration",
      description: "Individuell konfigurierte Computer, die auf Ihre spezifischen Bedürfnisse zugeschnitten sind, sei es für Gaming, Produktivität oder spezielle Arbeitsabläufe.",
      icon: <Cpu size={24} />,
      imageSrc: "https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&q=80",
      link: "/services#pc-building"
    }
  ];

  return (
    <div>
      <HeroSection />
      
      {/* Services Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
            <FadeIn>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2">Unsere Dienste</h2>
                <p className="text-muted-foreground max-w-2xl">
                  Professionelle IT-Support-Dienste von erfahrenen Technikern für alle Ihre Technologiebedürfnisse
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={1}>
              <Link 
                to="/services"
                className="mt-4 sm:mt-0 flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors"
              >
                Alle Dienste ansehen
                <MoveRight className="ml-1 h-4 w-4" />
              </Link>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <FadeIn key={index} delay={index + 2}>
                <ServiceCard
                  {...service}
                  className="h-full"
                />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      
      {/* Section Divider - Only before the Services Types section */}
      <SectionDivider position="top" />
      
      {/* Service Types Section - With fixed background color */}
      <section className="py-20 px-6 md:px-12 bg-[#232c3d]">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-2">Wir unterstützen alle Ihre Technik-Bedürfnisse</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Von kleinen Reparaturen bis hin zu kompletten IT-Infrastrukturlösungen
              </p>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { name: "Hardware", icon: <Cpu size={32} /> },
              { name: "Software", icon: <Laptop size={32} /> },
              { name: "Netzwerke", icon: <Shield size={32} /> },
              { name: "Beratung", icon: <CalendarDays size={32} /> }
            ].map((service, index) => (
              <ScaleIn 
                key={index}
                delay={index}
              >
                <div className="bg-white/10 backdrop-blur-sm dark:bg-white/10 dark:backdrop-blur-sm flex flex-col items-center justify-center py-8 px-4 text-center card-hover rounded-xl border border-white/20 dark:border-white/20 text-blue-900 dark:text-white">
                  <div className="text-blue-600 dark:text-blue-400 mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-medium text-blue-900 dark:text-white">
                    {service.name}
                  </h3>
                </div>
              </ScaleIn>
            ))}
          </div>
          
          <FadeIn delay={6}>
            <div className="mt-12 text-center">
              <Link
                to="/booking"
                className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 btn-glow"
              >
                Beratung buchen
                <MoveRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
      
      {/* Section Divider - After Service Types Section */}
      <SectionDivider position="bottom" />
      
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeIn>
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Benötigen Sie IT-Hilfe?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                Lassen Sie unser Team von erfahrenen IT-Fachleuten Ihre Technologieprobleme schnell und effizient lösen. Kontaktieren Sie uns noch heute.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/booking"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow"
                >
                  Jetzt kontaktieren
                  <MoveRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/services"
                  className="bg-transparent border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center"
                >
                  Dienste ansehen
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default Index;
