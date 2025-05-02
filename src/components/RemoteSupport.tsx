
import React from 'react';
import { Monitor, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FadeIn } from './ui/animated-element';

const RemoteSupport = () => {
  return (
    <section className="py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <FadeIn>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Remote Support</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Schneller IT-Support direkt am Bildschirm, ohne dass wir vor Ort sein müssen
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeIn delay={1}>
            <div className="glassmorphism p-6 flex flex-col items-center text-center card-hover">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
                <img 
                  src="https://download.teamviewer.com/favicon.ico" 
                  alt="TeamViewer Logo"
                  className="h-12 w-12 object-contain" 
                />
              </div>
              <h3 className="text-xl font-semibold mb-4">TeamViewer</h3>
              <p className="mb-6 text-muted-foreground">
                Sicheren Fernzugriff für schnelle Hilfe erlauben. TeamViewer ist eine sichere Software, die wir für den Remote-Support verwenden.
              </p>
              <Button 
                className="flex items-center gap-2 w-full"
                onClick={() => window.open("https://www.teamviewer.com/de/download/", "_blank")}
              >
                <Download size={16} />
                TeamViewer herunterladen
                <ExternalLink size={14} className="ml-1" />
              </Button>
            </div>
          </FadeIn>
          
          <FadeIn delay={2}>
            <div className="glassmorphism p-6 flex flex-col items-center text-center card-hover">
              <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
                <img 
                  src="https://www.splashtop.com/sites/default/files/favicon.png" 
                  alt="Splashtop Logo"
                  className="h-12 w-12 object-contain" 
                />
              </div>
              <h3 className="text-xl font-semibold mb-4">Splashtop SOS</h3>
              <p className="mb-6 text-muted-foreground">
                Alternative Remote-Support-Lösung für schnelle und sichere Hilfe. Kein Konto erforderlich.
              </p>
              <Button 
                className="flex items-center gap-2 w-full"
                onClick={() => window.open("https://my.splashtop.eu/sos/packages/download/TP44XPWJXKZ5EU", "_blank")}
              >
                <Download size={16} />
                Splashtop SOS herunterladen
                <ExternalLink size={14} className="ml-1" />
              </Button>
            </div>
          </FadeIn>
        </div>
        
        <FadeIn delay={3}>
          <div className="mt-10 glassmorphism p-6 text-center">
            <h3 className="text-xl font-semibold mb-3">Direkter Support per Telefon</h3>
            <p className="text-muted-foreground mb-4">
              Falls Sie lieber telefonischen Support wünschen, können Sie uns direkt anrufen
            </p>
            <Button 
              variant="outline" 
              className="flex items-center gap-2 mx-auto"
              onClick={() => window.location.href = "tel:+41123456789"}
            >
              <Phone size={18} />
              <span className="text-lg font-semibold">+41 123 456 789</span>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const Phone = ({ size, className }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export default RemoteSupport;
