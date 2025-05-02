
import React from 'react';
import { Home, Laptop } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceTypeSelectionProps {
  selectedType: string;
  setSelectedType: (type: string) => void;
  onContinue: () => void;
}

const ServiceTypeSelection: React.FC<ServiceTypeSelectionProps> = ({ 
  selectedType, 
  setSelectedType,
  onContinue
}) => {
  return (
    <div className="glassmorphism p-6 animate-fade-in">
      <h3 className="text-xl font-medium text-foreground mb-4">Art des Service auswählen</h3>
      <p className="text-muted-foreground mb-6">
        Bitte wählen Sie, ob Sie Unterstützung vor Ort oder Remote-Hilfe benötigen.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div 
          className={`border p-6 rounded-lg cursor-pointer transition-all duration-200 flex flex-col items-center text-center ${
            selectedType === 'home' 
              ? 'bg-blue-600/10 border-blue-600 dark:bg-blue-900/30' 
              : 'border-border hover:bg-secondary'
          }`}
          onClick={() => setSelectedType('home')}
        >
          <div className={`p-3 rounded-full mb-2 ${
            selectedType === 'home' 
              ? 'bg-blue-600/20 text-blue-600 dark:text-blue-400' 
              : 'bg-secondary text-foreground'
          }`}>
            <Home size={28} />
          </div>
          <h4 className="text-lg font-medium mb-1">Vor-Ort Service</h4>
          <p className="text-sm text-muted-foreground">
            Wir kommen zu Ihnen nach Hause oder ins Büro
          </p>
        </div>
        
        <div 
          className={`border p-6 rounded-lg cursor-pointer transition-all duration-200 flex flex-col items-center text-center ${
            selectedType === 'remote' 
              ? 'bg-blue-600/10 border-blue-600 dark:bg-blue-900/30' 
              : 'border-border hover:bg-secondary'
          }`}
          onClick={() => setSelectedType('remote')}
        >
          <div className={`p-3 rounded-full mb-2 ${
            selectedType === 'remote' 
              ? 'bg-blue-600/20 text-blue-600 dark:text-blue-400' 
              : 'bg-secondary text-foreground'
          }`}>
            <Laptop size={28} />
          </div>
          <h4 className="text-lg font-medium mb-1">Remote-Support</h4>
          <p className="text-sm text-muted-foreground">
            Wir helfen Ihnen aus der Ferne über eine sichere Verbindung
          </p>
        </div>
      </div>
      
      <Button 
        className="w-full bg-blue-600 hover:bg-blue-700" 
        onClick={onContinue}
        disabled={!selectedType}
      >
        Weiter
      </Button>
    </div>
  );
};

export default ServiceTypeSelection;
