
import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Clock, BriefcaseBusiness, MoveRight, Search } from "lucide-react";
import { getAllCareerPosts } from "@/services/ghostService";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SectionDivider from "@/components/SectionDivider";
import JobCard from "@/components/career/JobCard";

const Career = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch job posts data
  const { 
    data: jobPosts = [], 
    isLoading, 
    error 
  } = useQuery({
    queryKey: ['careerPosts'],
    queryFn: getAllCareerPosts,
  });

  useEffect(() => {
    if (error) {
      toast({
        title: "Fehler beim Laden der Stellenangebote",
        description: "Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
    }
  }, [error, toast]);

  // Filter jobs based on search term
  const filteredJobs = jobPosts.filter((job: any) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      job.title.toLowerCase().includes(searchLower) ||
      job.department.toLowerCase().includes(searchLower) ||
      job.location.toLowerCase().includes(searchLower)
    );
  });

  // Show fallback content if no Ghost CMS content is available
  const fallbackJobs = [
    {
      id: "1",
      title: "IT Support Specialist",
      slug: "it-support-specialist",
      location: "Frauenfeld",
      department: "IT Support",
      excerpt: "Als IT Support Specialist bei IT-Frauenfeld sind Sie verantwortlich für die Betreuung unserer Kunden bei technischen Problemen und Fragen.",
      date: "15.04.2025",
      featured: true
    },
    {
      id: "2",
      title: "DevOps Engineer",
      slug: "devops-engineer",
      location: "Frauenfeld",
      department: "Entwicklung",
      excerpt: "Wir suchen einen erfahrenen DevOps Engineer zur Verstärkung unseres Teams in Frauenfeld.",
      date: "10.04.2025",
      featured: false
    },
    {
      id: "3",
      title: "IT Security Specialist",
      slug: "it-security-specialist",
      location: "Frauenfeld",
      department: "IT Security",
      excerpt: "Für unseren Standort in Frauenfeld suchen wir einen IT Security Specialist mit Erfahrung in Netzwerksicherheit und Penetrationstests.",
      date: "05.04.2025",
      featured: false
    }
  ];

  const displayJobs = jobPosts.length > 0 ? filteredJobs : fallbackJobs;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-secondary/50 py-16 px-6 md:px-12 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Karriere bei IT-Frauenfeld</h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Werden Sie Teil eines dynamischen Teams, in dem Ihre Talente und Ideen geschätzt werden. Wir bieten spannende Herausforderungen und Entwicklungsmöglichkeiten in der IT-Branche.
            </p>
            <Button className="animate-fade-in animation-delay-200" size="lg">
              <a href="#open-positions" className="flex items-center">
                Offene Stellen ansehen <MoveRight className="ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Warum zu IT-Frauenfeld?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wir bieten mehr als nur einen Job - wir bieten eine Karriere mit Perspektiven
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glassmorphism p-6 text-center animate-fade-in">
              <div className="mx-auto bg-blue-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <BriefcaseBusiness className="h-8 w-8 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Flexible Arbeitsmodelle</h3>
              <p className="text-muted-foreground">
                Homeoffice-Möglichkeiten und flexible Arbeitszeiten für eine ausgeglichene Work-Life-Balance.
              </p>
            </div>

            <div className="glassmorphism p-6 text-center animate-fade-in animation-delay-100">
              <div className="mx-auto bg-blue-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-blue-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.478 48.478 0 0 1 12 20.904a48.481 48.481 0 0 1 8.232-4.41 60.72 60.72 0 0 0-.491-6.347m-15.482 0a50.492 50.492 0 0 0-2.121-3.593c-.922.234-1.828.52-2.712.86C2.42 9.064 5.192 9.5 8.25 9.5c3.422 0 6.5-.484 9.25-1.392.68-.211 1.365-.435 2.12-.671a50.478 50.478 0 0 0-2.37-3.29C14.586 2.76 13.396 2.282 12 2c-1.392.284-2.586.762-3.25 2.146" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Weiterbildung</h3>
              <p className="text-muted-foreground">
                Investieren Sie in Ihre Zukunft mit unseren kontinuierlichen Weiterbildungsprogrammen.
              </p>
            </div>

            <div className="glassmorphism p-6 text-center animate-fade-in animation-delay-200">
              <div className="mx-auto bg-blue-500/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-blue-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Offene Teamkultur</h3>
              <p className="text-muted-foreground">
                Ein kollegiales Arbeitsumfeld, in dem Ideen wertgeschätzt und gefördert werden.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider position="top" />

      {/* Current Openings Section */}
      <section id="open-positions" className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Aktuelle Stellenangebote</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Entdecken Sie Ihre Karrieremöglichkeiten bei IT-Frauenfeld
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-10">
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="text"
                placeholder="Suchen Sie nach Stellenangeboten..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="glassmorphism p-6">
                  <Skeleton className="h-7 w-3/4 mb-2" />
                  <div className="flex items-center space-x-4 mb-4">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                  <Skeleton className="h-14 w-full" />
                  <div className="mt-4">
                    <Skeleton className="h-8 w-28" />
                  </div>
                </div>
              ))}
            </div>
          ) : displayJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {displayJobs.map((job: any, index: number) => (
                <JobCard key={job.id} job={job} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium text-foreground mb-2">Keine Stellenangebote gefunden</h3>
              <p className="text-muted-foreground">
                Derzeit haben wir keine offenen Stellen, die Ihren Kriterien entsprechen.
              </p>
            </div>
          )}
        </div>
      </section>

      <SectionDivider position="bottom" />

      {/* Application Process Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Unser Bewerbungsprozess</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Transparenz ist uns wichtig - so läuft Ihre Bewerbung ab
            </p>
          </div>

          <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-16 md:left-1/2 top-0 bottom-0 w-1 bg-blue-500/20 hidden md:block"></div>

            {/* Steps */}
            <div className="space-y-12">
              {[
                {
                  title: "Bewerbung einreichen",
                  desc: "Senden Sie uns Ihre vollständigen Unterlagen mit Lebenslauf und Motivationsschreiben.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-blue-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
                    </svg>
                  )
                },
                {
                  title: "Erstes Gespräch",
                  desc: "Bei einem ersten Telefonat oder Video-Call lernen wir uns kennen.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-blue-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  )
                },
                {
                  title: "Fachliches Interview",
                  desc: "Im persönlichen Gespräch vertiefen wir fachliche Aspekte und beantworten Ihre Fragen.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-blue-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
                    </svg>
                  )
                },
                {
                  title: "Angebot und Onboarding",
                  desc: "Nach erfolgreicher Bewerbung erhalten Sie unser Angebot und wir planen gemeinsam Ihren Start.",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-blue-500">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9h2.25M5.904 18.75c.083.205.173.405.27.602.197.4-.078.898-.523.898h-.908c-.889 0-1.713-.518-1.972-1.368a12 12 0 01-.521-3.507c0-1.553.295-3.036.831-4.398C3.387 10.203 4.167 9.75 5 9.75h1.053c.472 0 .745.556.5.96a8.958 8.958 0 00-1.302 4.665c0 1.194.232 2.333.654 3.375z" />
                    </svg>
                  )
                }
              ].map((step, index) => (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''} items-center gap-8 animate-fade-in`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="w-32 h-32 rounded-full glassmorphism flex items-center justify-center flex-shrink-0 z-10 bg-background">
                    {step.icon}
                  </div>
                  <div className={`flex-1 text-center md:text-left ${index % 2 !== 0 ? 'md:text-right' : ''}`}>
                    <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground max-w-md mx-auto md:mx-0">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Bereit, Ihre Karriere auf die nächste Stufe zu bringen?</h2>
            <p className="text-white/80 max-w-3xl mx-auto mb-8 text-lg">
              Bewerben Sie sich jetzt bei IT-Frauenfeld und werden Sie Teil unseres Teams.
              Auch Initiativbewerbungen sind willkommen!
            </p>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              <a href="mailto:karriere@it-frauenfeld.ch" className="flex items-center">
                Jetzt bewerben <MoveRight className="ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Career;
