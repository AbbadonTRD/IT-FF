
import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const RemoteSupportOptions = () => {
  return (
    <div className="bg-[#131626] py-16 px-6 rounded-xl">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">Remote Support</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Schneller IT-Support direkt am Bildschirm, ohne dass wir vor Ort sein müssen
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#1c2139] p-6 rounded-xl flex flex-col items-center text-center">
            <div className="w-16 h-16 mb-6">
              <img 
                src="/lovable-uploads/ae059213-5c08-424a-b626-91dce3ad3b79.png" 
                alt="TeamViewer Logo"
                className="h-12 w-12 object-contain mx-auto" 
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white">TeamViewer</h3>
            <p className="mb-6 text-gray-300">
              Sicheren Fernzugriff für schnelle Hilfe erlauben. TeamViewer ist eine sichere Software, die wir für den Remote-Support verwenden.
            </p>
            <Button 
              className="flex items-center gap-2 w-full bg-blue-600 hover:bg-blue-700"
              onClick={() => window.open("https://www.teamviewer.com/de/download/", "_blank")}
            >
              <Download size={16} />
              TeamViewer herunterladen
              <ExternalLink size={14} className="ml-1" />
            </Button>
          </div>
          
          <div className="bg-[#1c2139] p-6 rounded-xl flex flex-col items-center text-center">
            <div className="w-16 h-16 mb-6">
              <img 
                src="/lovable-uploads/ae059213-5c08-424a-b626-91dce3ad3b79.png" 
                alt="Splashtop Logo"
                className="h-12 w-12 object-contain mx-auto" 
              />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white">Splashtop SOS</h3>
            <p className="mb-6 text-gray-300">
              Alternative Remote-Support-Lösung für schnelle und sichere Hilfe. Kein Konto erforderlich.
            </p>
            <Button 
              className="flex items-center gap-2 w-full bg-blue-600 hover:bg-blue-700"
              onClick={() => window.open("https://my.splashtop.eu/sos/packages/download/TP44XPWJXKZ5EU", "_blank")}
            >
              <Download size={16} />
              Splashtop SOS herunterladen
              <ExternalLink size={14} className="ml-1" />
            </Button>
          </div>
        </div>
        
        <div className="mt-10 bg-[#1c2139] p-6 rounded-xl text-center">
          <h3 className="text-xl font-semibold mb-3 text-white">Direkter Support per Telefon</h3>
          <p className="text-gray-300 mb-4">
            Falls Sie lieber telefonischen Support wünschen, können Sie uns direkt anrufen
          </p>
          <Button 
            variant="outline" 
            className="flex items-center gap-2 mx-auto border-blue-500 text-white hover:bg-blue-600/20"
            onClick={() => window.location.href = "tel:+41123456789"}
          >
            <span className="text-lg font-semibold">+41 123 456 789</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RemoteSupportOptions;
