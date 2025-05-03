
import React, { useEffect } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { Star, Award, Building, Users, CheckCircle, MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionDivider from "@/components/SectionDivider";
import { 
  technologyPartners, 
  clientLogos, 
  testimonials, 
  referencesStats 
} from "@/data/referencesData";

const References = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-secondary/50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Unsere Referenzen</h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Entdecken Sie, was unsere Kunden über unsere IT-Dienstleistungen sagen. Wir sind stolz darauf, mit Unternehmen verschiedener Größen und Branchen zusammenzuarbeiten.
            </p>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {referencesStats.map((stat, index) => {
              const IconComponent = {
                CheckCircle,
                Users,
                Building,
                Award
              }[stat.icon];

              return (
                <div
                  key={index}
                  className="glassmorphism p-6 text-center animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-blue-600 dark:text-blue-400 mb-4 flex justify-center">
                    {IconComponent && <IconComponent size={32} />}
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider before Technology Partners */}
      <SectionDivider position="top" />
      
      {/* Technology Partners Section */}
      <section className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Technology Partners</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wir arbeiten mit führenden Technologieanbietern zusammen, um Ihnen die besten Lösungen zu bieten
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologyPartners.map((partner, index) => (
              <div 
                key={index} 
                className="glassmorphism p-6 flex flex-col items-center text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-20 flex items-center justify-center mb-6 bg-white/80 dark:bg-black/20 rounded-lg p-4 w-full">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="h-full max-h-16 w-auto object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{partner.name}</h3>
                <p className="text-muted-foreground">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider after Technology Partners */}
      <SectionDivider position="bottom" />
      
      {/* Testimonials Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Kundenbewertungen</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Überzeugen Sie sich selbst von der Qualität unserer Arbeit
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                {...testimonial}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider before Clients Section */}
      <SectionDivider position="top" />
      
      {/* Clients Section */}
      <section className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Unsere Kunden</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wir sind stolz auf das Vertrauen dieser Unternehmen
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {clientLogos.map((client, index) => (
              <div
                key={index}
                className="glassmorphism p-4 flex items-center justify-center h-24 animate-fade-in card-hover"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <img src={client.logo} alt={client.name} className="max-h-12 max-w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider before CTA Section */}
      <SectionDivider position="bottom" />
      
      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Bereit für professionelle IT-Unterstützung?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Werden Sie Teil unserer zufriedenen Kundschaft. Lassen Sie uns besprechen, wie wir Ihre IT-Anforderungen optimal erfüllen können.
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

export default References;
