
import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RemoteSupportOptions = () => {
  // Handler functions for the buttons
  const handleTeamViewerDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open("https://www.teamviewer.com/de/download/", "_blank", "noopener,noreferrer");
  };

  const handleSplashtopDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    window.open("https://my.splashtop.eu/sos/packages/download/TP44XPWJXKZ5EU", "_blank", "noopener,noreferrer");
  };

  const handlePhoneCall = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = "tel:+41123456789";
  };

  return <div className="py-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-2">Fernwartungsoptionen</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Schneller IT-Support direkt am Bildschirm, ohne dass wir vor Ort sein müssen
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glassmorphism p-6 rounded-xl flex flex-col items-center text-center">
          <div className="w-16 h-16 mb-6 flex items-center justify-center">
            <img alt="TeamViewer Logo" className="w-16 h-16 object-contain" onError={e => {
            const target = e.target as HTMLImageElement;
            target.src = "https://www.teamviewer.com/wp-content/themes/tv-wordpress-theme/dist/img/visual.svg";
          }} src="/lovable-uploads/03b73455-28c2-43a0-86c9-917e453bd5b9.png" />
          </div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">TeamViewer</h3>
          <p className="mb-6 text-muted-foreground">
            Sicheren Fernzugriff für schnelle Hilfe erlauben. TeamViewer ist eine sichere Software, die wir für den Remote-Support verwenden.
          </p>
          <div className="mt-auto w-full">
            <Button 
              className="flex items-center gap-2 w-full" 
              onClick={handleTeamViewerDownload}
              type="button"
            >
              <Download size={16} />
              TeamViewer herunterladen
              <ExternalLink size={14} className="ml-1" />
            </Button>
          </div>
        </div>
        
        <div className="glassmorphism p-6 rounded-xl flex flex-col items-center text-center">
          <div className="w-16 h-16 mb-6 flex items-center justify-center">
            <img alt="Splashtop SOS Logo" className="w-16 h-16 object-contain" onError={e => {
            const target = e.target as HTMLImageElement;
            target.src = "https://www.splashtop.com/wp-content/uploads/Splashtop-Logo-Horizontal-300x75-1.png";
          }} src="/lovable-uploads/41522df3-3248-4376-9cb8-6744ca5070d4.png" />
          </div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">Splashtop SOS</h3>
          <p className="mb-6 text-muted-foreground">
            Alternative Remote-Support-Lösung für schnelle und sichere Hilfe. Kein Konto erforderlich.
          </p>
          <div className="mt-auto w-full">
            <Button 
              className="flex items-center gap-2 w-full" 
              onClick={handleSplashtopDownload}
              type="button"
            >
              <Download size={16} />
              Splashtop SOS herunterladen
              <ExternalLink size={14} className="ml-1" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="mt-8 glassmorphism p-6 rounded-xl text-center">
        <h3 className="text-xl font-semibold mb-3 text-foreground">Direkter Support per Telefon</h3>
        <p className="text-muted-foreground mb-4">
          Falls Sie lieber telefonischen Support wünschen, können Sie uns direkt anrufen
        </p>
        <Button 
          variant="outline" 
          className="flex items-center gap-2 mx-auto border-blue-500 hover:bg-blue-600/20" 
          onClick={handlePhoneCall}
          type="button"
        >
          <span className="text-lg font-semibold">+41 123 456 789</span>
        </Button>
      </div>
    </div>;
};

export default RemoteSupportOptions;
