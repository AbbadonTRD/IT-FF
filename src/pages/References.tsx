import React, { useEffect, useState } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { Star, Award, Building, Users, CheckCircle, MoveRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import SectionDivider from "@/components/SectionDivider";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { getAllTestimonials, getAllCaseStudies } from "@/services/referencesService";
import { Testimonial, CaseStudy } from "@/types/contentful";
import { useQuery } from "@tanstack/react-query";

const References = () => {
  const { toast } = useToast();
  
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch testimonials data
  const { 
    data: testimonials = [], 
    isLoading: isLoadingTestimonials,
    error: testimonialsError
  } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getAllTestimonials,
  });

  // Fetch case studies data
  const { 
    data: caseStudies = [], 
    isLoading: isLoadingCaseStudies,
    error: caseStudiesError
  } = useQuery({
    queryKey: ['caseStudies'],
    queryFn: getAllCaseStudies,
  });

  useEffect(() => {
    if (testimonialsError) {
      toast({
        title: "Fehler beim Laden der Testimonials",
        description: "Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
    }
    
    if (caseStudiesError) {
      toast({
        title: "Fehler beim Laden der Fallstudien",
        description: "Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
    }
  }, [testimonialsError, caseStudiesError, toast]);

  // Fallback testimonials data if loading fails
  const fallbackTestimonials = [
    {
      id: "fallback1",
      name: "Sarah Müller",
      position: "IT-Managerin",
      company: "Müller GmbH",
      testimonial: "Das TechSOS Team hat unsere IT-Probleme schnell und effizient gelöst. Die Servicequalität war ausgezeichnet und die Kommunikation immer professionell. Wir können ihre Dienstleistungen nur empfehlen.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      id: "fallback2",
      name: "Markus Weber",
      position: "Geschäftsführer",
      company: "Weber & Partner",
      testimonial: "Wir arbeiten seit Jahren mit TechSOS zusammen und sind immer wieder begeistert von ihrer Kompetenz und Zuverlässigkeit. Egal ob Hardware-Probleme oder Netzwerkoptimierung, das Team findet stets die richtige Lösung.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/men/57.jpg"
    },
    {
      name: "Emma Schmidt",
      position: "Büroleiterin",
      company: "Schmidt Consulting",
      testimonial: "Nachdem unser alter IT-Dienstleister uns im Stich gelassen hatte, kam TechSOS zur Rettung. Sie haben nicht nur die akuten Probleme behoben, sondern auch langfristige Lösungen implementiert, die unsere IT-Infrastruktur deutlich verbessert haben.",
      rating: 4,
      imageSrc: "https://randomuser.me/api/portraits/women/45.jpg"
    },
    {
      name: "Jan Becker",
      position: "Inhaber",
      company: "Becker Elektronik",
      testimonial: "Die Umstellung auf ein neues Netzwerksystem war dank TechSOS völlig problemlos. Die Beratung war kompetent und die Umsetzung erfolgte schnell und ohne Unterbrechung unseres Tagesgeschäfts.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/men/23.jpg"
    },
    {
      name: "Lisa Chen",
      position: "Marketing Direktorin",
      company: "Chen Solutions GmbH",
      testimonial: "Unser jährliches Firmenevent benötigte eine besondere technische Unterstützung, und TechSOS hat unsere Erwartungen übertroffen. Die Präsentationstechnik funktionierte einwandfrei und das Team stand für Fragen jederzeit zur Verfügung.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/women/69.jpg"
    },
    {
      name: "David Hoffmann",
      position: "IT-Koordinator",
      company: "Hoffmann Logistik",
      testimonial: "Die regelmäßige Wartung unserer IT-Systeme durch TechSOS hat die Anzahl der Ausfälle drastisch reduziert. Der Support ist schnell erreichbar und kompetent - genau das, was wir brauchen.",
      rating: 4,
      imageSrc: "https://randomuser.me/api/portraits/men/72.jpg"
    }
  ];
  
  // Fallback case studies if loading fails
  const fallbackCaseStudies = [
    {
      id: "cs1",
      title: "Netzwerkmodernisierung für mittelständisches Unternehmen",
      description: "Komplette Überarbeitung der Netzwerkinfrastruktur mit sicherer VPN-Lösung und optimiertem WLAN für 50+ Mitarbeiter.",
      imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80",
      tags: ["Netzwerk", "Sicherheit", "WLAN"],
      readMoreLink: "#"
    },
    {
      id: "cs2",
      title: "Cloud-Migration für Steuerkanzlei",
      description: "Sichere Migration aller Daten und Anwendungen in die Cloud mit besonderem Fokus auf Datenschutz und Verfügbarkeit.",
      imageSrc: "https://images.unsplash.com/photo-1544890225-2f3faec4cd60?auto=format&fit=crop&q=80",
      tags: ["Cloud", "Datenschutz", "Migration"],
      readMoreLink: "#"
    },
    {
      id: "cs3",
      title: "IT-Support für Einzelhandelsgruppe",
      description: "Fortlaufende IT-Betreuung von 12 Filialen mit zentraler Verwaltung, Kassensystemen und Warenwirtschaft.",
      imageSrc: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80",
      tags: ["Support", "Handel", "Kassensysteme"],
      readMoreLink: "#"
    }
  ];
  
  // Use fallback data if needed
  const displayTestimonials = testimonials.length > 0 ? testimonials : fallbackTestimonials;
  const displayCaseStudies = caseStudies.length > 0 ? caseStudies : fallbackCaseStudies;
  
  const clientLogos = [
    {
      name: "Müller GmbH",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Müller"
    },
    {
      name: "Weber & Partner",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Weber"
    },
    {
      name: "Schmidt Consulting",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Schmidt"
    },
    {
      name: "Becker Elektronik",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Becker"
    },
    {
      name: "Chen Solutions GmbH",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Chen"
    },
    {
      name: "Hoffmann Logistik",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Hoffmann"
    }
  ];
  
  const stats = [
    {
      icon: <CheckCircle size={32} />,
      value: "500+",
      label: "Abgeschlossene Projekte"
    },
    {
      icon: <Users size={32} />,
      value: "98%",
      label: "Kundenzufriedenheit"
    },
    {
      icon: <Building size={32} />,
      value: "50+",
      label: "Firmenkunden"
    },
    {
      icon: <Award size={32} />,
      value: "12",
      label: "Jahre Erfahrung"
    }
  ];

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
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glassmorphism p-6 text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider before Case Studies */}
      <SectionDivider position="top" />
      
      {/* Case Studies Section */}
      <section className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Ausgewählte Projekte</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Beispiele unserer erfolgreichen IT-Lösungen und Implementierungen
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoadingCaseStudies ? (
              // Show skeletons while loading
              Array(3).fill(0).map((_, index) => (
                <div key={`skeleton-${index}`} className="glassmorphism overflow-hidden rounded-xl border border-blue-300/50 dark:border-blue-500/10 h-full flex flex-col">
                  <div className="h-48 md:h-56">
                    <Skeleton className="h-full w-full" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <Skeleton className="h-7 w-3/4 mb-2" />
                    <Skeleton className="h-20 mb-4" />
                    <Skeleton className="h-5 w-32 mt-auto" />
                  </div>
                </div>
              ))
            ) : (
              displayCaseStudies.map((caseStudy, index) => (
                <div 
                  key={caseStudy.id} 
                  className="glassmorphism overflow-hidden rounded-xl border border-blue-300/50 dark:border-blue-500/10 h-full flex flex-col animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="h-48 md:h-56 overflow-hidden relative">
                    <img 
                      src={caseStudy.imageSrc} 
                      alt={caseStudy.title} 
                      className="object-cover h-full w-full transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                      {caseStudy.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex} 
                          className="bg-blue-600 dark:bg-blue-500 px-3 py-1 text-xs font-medium text-white rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-foreground mb-2">{caseStudy.title}</h3>
                    <p className="text-muted-foreground mb-4 flex-grow">{caseStudy.description}</p>
                    <a 
                      href={caseStudy.readMoreLink} 
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors mt-auto"
                    >
                      Mehr erfahren
                      <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider after Case Studies */}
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
            {isLoadingTestimonials ? (
              // Show skeletons while loading
              Array(6).fill(0).map((_, index) => (
                <div key={`skeleton-${index}`} className="glassmorphism p-6 relative">
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 items-start sm:items-center">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div>
                      <Skeleton className="h-5 w-32 mb-1" />
                      <Skeleton className="h-4 w-48 mb-1" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                  <Skeleton className="h-24 w-full" />
                </div>
              ))
            ) : (
              displayTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={testimonial.id}
                  {...testimonial}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))
            )}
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
