
import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RemoteSupportOptions = () => {
  return (
    <div className="py-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-2">Fernwartungsoptionen</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Schneller IT-Support direkt am Bildschirm, ohne dass wir vor Ort sein müssen
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/80 dark:bg-[#1c2139] p-6 rounded-xl flex flex-col items-center text-center border border-blue-300/50 dark:border-blue-500/10 shadow-md">
          <div className="w-16 h-16 mb-6">
            <img 
              src="/lovable-uploads/ae059213-5c08-424a-b626-91dce3ad3b79.png" 
              alt="TeamViewer Logo"
              className="h-12 w-12 object-contain mx-auto" 
            />
          </div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">TeamViewer</h3>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Sicheren Fernzugriff für schnelle Hilfe erlauben. TeamViewer ist eine sichere Software, die wir für den Remote-Support verwenden.
          </p>
          <Button 
            className="flex items-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => window.open("https://www.teamviewer.com/de/download/", "_blank")}
          >
            <Download size={16} />
            TeamViewer herunterladen
            <ExternalLink size={14} className="ml-1" />
          </Button>
        </div>
        
        <div className="bg-white/80 dark:bg-[#1c2139] p-6 rounded-xl flex flex-col items-center text-center border border-blue-300/50 dark:border-blue-500/10 shadow-md">
          <div className="w-16 h-16 mb-6">
            <img 
              src="/lovable-uploads/ae059213-5c08-424a-b626-91dce3ad3b79.png" 
              alt="Splashtop Logo"
              className="h-12 w-12 object-contain mx-auto" 
            />
          </div>
          <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Splashtop SOS</h3>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Alternative Remote-Support-Lösung für schnelle und sichere Hilfe. Kein Konto erforderlich.
          </p>
          <Button 
            className="flex items-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => window.open("https://my.splashtop.eu/sos/packages/download/TP44XPWJXKZ5EU", "_blank")}
          >
            <Download size={16} />
            Splashtop SOS herunterladen
            <ExternalLink size={14} className="ml-1" />
          </Button>
        </div>
      </div>
      
      <div className="mt-8 bg-white/80 dark:bg-[#1c2139] p-6 rounded-xl text-center border border-blue-300/50 dark:border-blue-500/10 shadow-md">
        <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Direkter Support per Telefon</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Falls Sie lieber telefonischen Support wünschen, können Sie uns direkt anrufen
        </p>
        <Button 
          variant="outline" 
          className="flex items-center gap-2 mx-auto border-blue-500 text-gray-800 dark:text-white hover:bg-blue-600/20"
          onClick={() => window.location.href = "tel:+41123456789"}
        >
          <span className="text-lg font-semibold">+41 123 456 789</span>
        </Button>
      </div>
    </div>
  );
};

export default RemoteSupportOptions;
