
import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, ChevronLeft, Share2, Printer, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";

interface JobDetailProps {
  job: {
    id: string;
    title: string;
    slug: string;
    location: string;
    department: string;
    content: string;
    date: string;
    imageSrc?: string;
  };
}

const JobDetail = ({ job }: JobDetailProps) => {
  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Stellenangebot: ${job.title}`,
        text: `Stellenangebot bei IT-Frauenfeld: ${job.title}`,
        url: window.location.href,
      }).catch((error) => console.log('Error sharing', error));
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back button */}
      <div className="mb-8">
        <Button variant="ghost" asChild>
          <Link to="/career" className="flex items-center hover:text-blue-500">
            <ChevronLeft className="mr-1" size={16} />
            <span>Zurück zu allen Stellen</span>
          </Link>
        </Button>
      </div>

      {/* Job header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{job.title}</h1>
        
        <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6 text-sm text-muted-foreground">
          <div className="flex items-center">
            <MapPin size={16} className="mr-1 text-blue-500" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center">
            <Clock size={16} className="mr-1 text-blue-500" />
            <span>Veröffentlicht am {job.date}</span>
          </div>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-1 text-blue-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
            </svg>
            <span>{job.department}</span>
          </div>
        </div>
        
        {/* Action buttons */}
        <div className="flex flex-wrap gap-3">
          <Button className="flex items-center">
            <Link to={`mailto:karriere@it-frauenfeld.ch?subject=Bewerbung: ${job.title}`} className="flex items-center">
              Jetzt bewerben
            </Link>
          </Button>
          <Button variant="outline" className="flex items-center" onClick={handlePrint}>
            <Printer size={16} className="mr-2" />
            Drucken
          </Button>
          <Button variant="outline" className="flex items-center" onClick={handleShare}>
            <Share2 size={16} className="mr-2" />
            Teilen
          </Button>
          <Button variant="outline" className="flex items-center">
            <Bookmark size={16} className="mr-2" />
            Merken
          </Button>
        </div>
      </div>

      {job.imageSrc && (
        <div className="mb-8">
          <img 
            src={job.imageSrc} 
            alt={job.title} 
            className="w-full h-60 object-cover rounded-lg"
          />
        </div>
      )}

      {/* Job description */}
      <div className="glassmorphism p-8">
        <div 
          className="prose prose-blue dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: job.content }}
        />
      </div>

      {/* Apply now section */}
      <div className="mt-10 mb-16 glassmorphism p-8 text-center">
        <h3 className="text-2xl font-bold text-foreground mb-4">Interessiert an dieser Position?</h3>
        <p className="text-muted-foreground mb-6">
          Wir freuen uns auf Ihre Bewerbung! Senden Sie uns Ihren Lebenslauf und ein Motivationsschreiben.
        </p>
        <Button size="lg">
          <Link to={`mailto:karriere@it-frauenfeld.ch?subject=Bewerbung: ${job.title}`} className="flex items-center">
            Jetzt bewerben
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default JobDetail;
