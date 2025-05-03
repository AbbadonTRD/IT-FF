
import React from 'react';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ProblemTypeSelectorProps {
  problemType: string;
  onProblemTypeChange: (value: string) => void;
  className?: string;
}

const problemTypes = [
  'PC Problem', 'Netzwerkstörung', 'Software Installation', 'Hardware Reparatur',
  'Virenentfernung', 'Datenrettung', 'Smart Home Setup', 'Allgemeine Beratung',
  'Andere'
];

const ProblemTypeSelector: React.FC<ProblemTypeSelectorProps> = ({ 
  problemType,
  onProblemTypeChange,
  className = ""
}) => {
  return (
    <div>
      <label className="block text-foreground font-medium mb-2">Problem-Typ</label>
      <Select value={problemType} onValueChange={onProblemTypeChange}>
        <SelectTrigger className={`bg-background border-blue-500/50 pointer-events-auto ${className}`}>
          <SelectValue placeholder="Wählen Sie einen Problem-Typ" />
        </SelectTrigger>
        <SelectContent className="bg-popover border-blue-500/50 z-50 pointer-events-auto">
          {problemTypes.map(type => (
            <SelectItem key={type} value={type} className="text-base py-2.5">{type}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default ProblemTypeSelector;
