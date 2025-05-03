
import React, { useEffect, useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CalendarClock, Info } from 'lucide-react';
import { de } from 'date-fns/locale';
import { getAvailableSlots, AvailableSlot, getAvailabilityColor } from '@/services/bookingService';
import { format, isEqual } from 'date-fns';
import { useIsMobile } from '@/hooks/use-mobile';

interface CalendarSectionProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  timeSlot: string;
  setTimeSlot: (timeSlot: string) => void;
  problemType: string;
  setProblemType: (problemType: string) => void;
}

// Limited time slots as requested (only 18:00 and 19:00)
const availableTimeSlots = [
  '18:00 Uhr', '19:00 Uhr'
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
  const [availabilityData, setAvailabilityData] = useState<AvailableSlot[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const isMobile = useIsMobile();

  // Fetch availability data on component mount
  useEffect(() => {
    const fetchAvailabilityData = async () => {
      setLoading(true);
      try {
        const data = await getAvailableSlots();
        console.log("Fetched availability data:", data);
        setAvailabilityData(data);
      } catch (error) {
        console.error("Error fetching availability data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAvailabilityData();
  }, []);

  // When a date is selected, reset the time slot if it's not available for the selected date
  useEffect(() => {
    if (date && timeSlot) {
      const dateString = format(date, 'yyyy-MM-dd');
      const slotData = availabilityData.find(slot => slot.day === dateString);
      
      if (slotData) {
        if (timeSlot === '18:00 Uhr' && slotData.slots_18_00 <= 0) {
          setTimeSlot('');
        } else if (timeSlot === '19:00 Uhr' && slotData.slots_19_00 <= 0) {
          setTimeSlot('');
        }
      }
    }
  }, [date, timeSlot, availabilityData, setTimeSlot]);

  // Function to check if a date is a Sunday
  const isSunday = (date: Date): boolean => {
    return date.getDay() === 0; // 0 is Sunday in JavaScript
  };

  // Function to check if a day is fully booked
  const isFullyBooked = (date: Date): boolean => {
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    if (!slotData) return false;
    
    return slotData.slots_18_00 <= 0 && slotData.slots_19_00 <= 0;
  };

  // Get availability color for a date based on available slots
  const getDateAvailabilityColor = (date: Date): string => {
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    if (!slotData) return '';
    
    return getAvailabilityColor(slotData.slots_18_00, slotData.slots_19_00);
  };

  // Custom day renderer for the calendar
  const renderDay = (day: Date, selectedDate: Date | undefined): JSX.Element => {
    const dateString = format(day, 'd');
    const isSelected = selectedDate && isEqual(day, selectedDate);
    
    // Add availability color classes
    const availabilityColor = getDateAvailabilityColor(day);
    
    return (
      <div className={`h-full w-full flex items-center justify-center rounded-full
        ${isSelected ? 'bg-primary text-primary-foreground' : availabilityColor}`}>
        {dateString}
      </div>
    );
  };

  const handleDateSelect = (newDate: Date | undefined) => {
    if (newDate) {
      console.log("Date selected:", format(newDate, 'yyyy-MM-dd'));
    }
    setDate(newDate);
  };

  const handleTimeSlotChange = (value: string) => {
    console.log("Time slot selected:", value);
    setTimeSlot(value);
  };

  const handleProblemTypeChange = (value: string) => {
    console.log("Problem type selected:", value);
    setProblemType(value);
  };

  // Use different styles for desktop and mobile
  const selectClasses = isMobile
    ? "text-base bg-background border-blue-500/50 py-3 px-4 h-auto"
    : "bg-background border-blue-500/50";

  return (
    <div className="glassmorphism p-4 md:p-6 animate-fade-in">
      <div className="flex items-center space-x-2 mb-4">
        <CalendarClock className="h-5 w-5 text-blue-500" />
        <h3 className="text-xl font-medium">Datum & Uhrzeit wählen</h3>
      </div>
      
      <div className="calendar-container pointer-events-auto">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          locale={de}
          disabled={(date) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const sixMonthsLater = new Date();
            sixMonthsLater.setMonth(sixMonthsLater.getMonth() + 6);
            
            return date < today || date > sixMonthsLater || isSunday(date) || isFullyBooked(date);
          }}
          className="rounded-md border border-blue-500/50 bg-background w-full pointer-events-auto"
          components={{
            Day: ({ date: dayDate, selected }) => renderDay(dayDate, selected ? new Date(selected) : undefined)
          }}
        />

        <div className="mt-2 flex items-center text-sm text-muted-foreground">
          <Info className="h-4 w-4 mr-1" />
          <span>Hinweis: Gelb = begrenzte Verfügbarkeit, Rot = ausgebucht, Sonntags geschlossen</span>
        </div>
      </div>
      
      <div className="mt-6">
        <label className="block text-foreground font-medium mb-2">Uhrzeit wählen</label>
        <Select value={timeSlot} onValueChange={handleTimeSlotChange}>
          <SelectTrigger className={`${selectClasses} pointer-events-auto`}>
            <SelectValue placeholder="Wählen Sie eine Uhrzeit" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-blue-500/50 z-50 pointer-events-auto">
            {availableTimeSlots.map(time => {
              // Check if the selected date has slots available for this time
              let disabled = false;
              if (date) {
                const dateString = format(date, 'yyyy-MM-dd');
                const slotData = availabilityData.find(slot => slot.day === dateString);
                
                if (slotData) {
                  if (time === '18:00 Uhr' && slotData.slots_18_00 <= 0) {
                    disabled = true;
                  } else if (time === '19:00 Uhr' && slotData.slots_19_00 <= 0) {
                    disabled = true;
                  }
                }
              }
              
              return (
                <SelectItem 
                  key={time} 
                  value={time}
                  disabled={disabled}
                  className="text-base py-2.5"
                >
                  {time} {disabled ? '(Ausgebucht)' : ''}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>
      
      <div className="mt-4">
        <label className="block text-foreground font-medium mb-2">Problem-Typ</label>
        <Select value={problemType} onValueChange={handleProblemTypeChange}>
          <SelectTrigger className={`${selectClasses} pointer-events-auto`}>
            <SelectValue placeholder="Wählen Sie einen Problem-Typ" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-blue-500/50 z-50 pointer-events-auto">
            {problemTypes.map(type => (
              <SelectItem key={type} value={type} className="text-base py-2.5">{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default CalendarSection;
