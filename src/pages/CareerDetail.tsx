
import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { getCareerPostBySlug } from "@/services/ghostService";
import { Skeleton } from "@/components/ui/skeleton";
import JobDetail from "@/components/career/JobDetail";

const CareerDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch job post data
  const { 
    data: job, 
    isLoading, 
    error 
  } = useQuery({
    queryKey: ['careerPost', slug],
    queryFn: () => getCareerPostBySlug(slug || ''),
    enabled: !!slug
  });

  // Show error toast and redirect if post not found
  useEffect(() => {
    if (error) {
      toast({
        title: "Fehler beim Laden der Stellenanzeige",
        description: "Die angeforderte Stellenanzeige konnte nicht gefunden werden.",
        variant: "destructive",
      });
      
      // Redirect to career page after a short delay
      const timer = setTimeout(() => {
        navigate('/career');
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [error, toast, navigate]);

  // Fallback job data if needed
  const fallbackJob = {
    id: "fallback1",
    title: "IT Support Specialist",
    slug: "it-support-specialist",
    location: "Frauenfeld",
    department: "IT Support",
    content: `
      <h2>Über die Position</h2>
      <p>Als IT Support Specialist bei IT-Frauenfeld sind Sie verantwortlich für die Betreuung unserer Kunden bei technischen Problemen und Fragen.</p>
      
      <h3>Ihre Aufgaben</h3>
      <ul>
        <li>Erster Ansprechpartner für IT-Support-Anfragen per Telefon, E-Mail und vor Ort</li>
        <li>Installation, Konfiguration und Wartung von Hardware und Software</li>
        <li>Dokumentation von Störungen und Lösungen</li>
        <li>Unterstützung bei IT-Projekten</li>
      </ul>
      
      <h3>Ihr Profil</h3>
      <ul>
        <li>Abgeschlossene Ausbildung im IT-Bereich</li>
        <li>Erste Erfahrungen im IT-Support</li>
        <li>Sehr gute Deutsch- und Englischkenntnisse</li>
        <li>Kundenorientierte und kommunikative Persönlichkeit</li>
        <li>Teamfähigkeit und Eigeninitiative</li>
      </ul>
      
      <h3>Wir bieten</h3>
      <ul>
        <li>Ein dynamisches und wachsendes Arbeitsumfeld</li>
        <li>Flache Hierarchien und kurze Entscheidungswege</li>
        <li>Attraktive Vergütung und Sozialleistungen</li>
        <li>Möglichkeiten zur beruflichen Weiterentwicklung</li>
        <li>Flexible Arbeitszeiten und Home-Office-Möglichkeiten</li>
      </ul>
    `,
    date: "15.04.2025",
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="pt-32 pb-16 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <Skeleton className="h-8 w-24 mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <div className="flex gap-4 mb-6">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-36" />
            <Skeleton className="h-5 w-24" />
          </div>
          <div className="flex gap-3 mb-8">
            <Skeleton className="h-10 w-32" />
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
            <Skeleton className="h-10 w-24" />
          </div>
          <div className="glassmorphism p-8">
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  // Use real data or fallback data
  const jobData = job || fallbackJob;

  return (
    <div className="pt-32 pb-16 px-6 md:px-12">
      <JobDetail job={jobData} />
    </div>
  );
};

export default CareerDetail;
