
import React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CalendarClock } from 'lucide-react';

interface CalendarSectionProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  timeSlot: string;
  setTimeSlot: (timeSlot: string) => void;
  problemType: string;
  setProblemType: (problemType: string) => void;
}

const availableTimeSlots = [
  '9:00 Uhr', '10:00 Uhr', '11:00 Uhr', '12:00 Uhr',
  '13:00 Uhr', '14:00 Uhr', '15:00 Uhr', '16:00 Uhr',
  '17:00 Uhr', '18:00 Uhr', '19:00 Uhr'
];

const problemTypes = [
  'PC Problem', 'Netzwerkstörung', 'Software Installation', 'Hardware Reparatur',
  'Virenentfernung', 'Datenrettung', 'Smart Home Setup', 'Allgemeine Beratung',
  'Andere'
];

const CalendarSection: React.FC<CalendarSectionProps> = ({
  date,
  setDate,
  timeSlot,
  setTimeSlot,
  problemType,
  setProblemType
}) => {
  return (
    <div className="glassmorphism p-6 animate-fade-in">
      <div className="flex items-center space-x-2 mb-4">
        <CalendarClock className="h-5 w-5 text-blue-500" />
        <h3 className="text-xl font-medium">Datum & Uhrzeit wählen</h3>
      </div>
      
      <div className="calendar-container pointer-events-auto">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          locale={de}
          disabled={(date) => date < new Date() || date > new Date(new Date().setMonth(new Date().getMonth() + 6))}
          className="rounded-md border border-blue-500/50 bg-background"
        />
      </div>
      
      <div className="mt-6">
        <label className="block text-foreground mb-2">Uhrzeit wählen</label>
        <Select value={timeSlot} onValueChange={setTimeSlot}>
          <SelectTrigger className="bg-background border-blue-500/50">
            <SelectValue placeholder="Wählen Sie eine Uhrzeit" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-blue-500/50">
            {availableTimeSlots.map(time => (
              <SelectItem key={time} value={time}>{time}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <div className="mt-4">
        <label className="block text-foreground mb-2">Problem-Typ</label>
        <Select value={problemType} onValueChange={setProblemType}>
          <SelectTrigger className="bg-background border-blue-500/50">
            <SelectValue placeholder="Wählen Sie einen Problem-Typ" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-blue-500/50">
            {problemTypes.map(type => (
              <SelectItem key={type} value={type}>{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

// Add the import for date-fns locale
import { de } from 'date-fns/locale';

export default CalendarSection;
