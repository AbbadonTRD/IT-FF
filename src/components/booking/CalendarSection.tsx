
import React, { useEffect } from 'react';
import { CalendarClock } from 'lucide-react';
import { getAvailableSlots, AvailableSlot } from '@/services/bookingService';
import { useIsMobile } from '@/hooks/use-mobile';
import { toast } from '@/hooks/use-toast';
import { useAvailabilityData } from '@/hooks/useAvailabilityData';
import DateSelector from './DateSelector';
import TimeSlotSelector from './TimeSlotSelector';
import ProblemTypeSelector from './ProblemTypeSelector';

interface CalendarSectionProps {
  date: Date | undefined;
  setDate: (date: Date | undefined) => void;
  timeSlot: string;
  setTimeSlot: (timeSlot: string) => void;
  problemType: string;
  setProblemType: (problemType: string) => void;
}

const CalendarSection: React.FC<CalendarSectionProps> = ({
  date,
  setDate,
  timeSlot,
  setTimeSlot,
  problemType,
  setProblemType
}) => {
  const isMobile = useIsMobile();
  const { availabilityData, loading, refetchAvailabilityData } = useAvailabilityData();

  useEffect(() => {
    // Log calendar interaction events
    console.log("CalendarSection rendered with:", { date, timeSlot, availabilityDataCount: availabilityData.length });
  }, [date, timeSlot, availabilityData]);

  // Reset time slot if it's not available for the selected date
  useEffect(() => {
    if (date && timeSlot) {
      const dateStr = date.toISOString().split('T')[0];
      const slotData = availabilityData.find(slot => slot.day === dateStr);
      
      if (slotData) {
        if (timeSlot === '18:00 Uhr' && slotData.slots_18_00 <= 0) {
          setTimeSlot('');
          console.log("Resetting time slot 18:00 as it's no longer available");
        } else if (timeSlot === '19:00 Uhr' && slotData.slots_19_00 <= 0) {
          setTimeSlot('');
          console.log("Resetting time slot 19:00 as it's no longer available");
        }
      }
    }
  }, [date, timeSlot, availabilityData, setTimeSlot]);

  const handleDateSelect = (newDate: Date | undefined) => {
    console.log("Date selected in CalendarSection:", newDate);
    setDate(newDate);
    // Reset time slot when date changes
    setTimeSlot('');
  };

  // Use different styles for desktop and mobile
  const selectClasses = isMobile
    ? "text-base py-3 px-4 h-auto"
    : "";

  return (
    <div className="glassmorphism p-4 md:p-6 animate-fade-in pointer-events-auto" style={{ zIndex: 20 }}>
      <div className="flex items-center space-x-2 mb-4">
        <CalendarClock className="h-5 w-5 text-blue-500" />
        <h3 className="text-xl font-medium">Datum & Uhrzeit wählen</h3>
      </div>
      
      <DateSelector
        date={date}
        onDateChange={handleDateSelect}
        availabilityData={availabilityData}
        isLoading={loading}
      />
      
      <TimeSlotSelector
        date={date}
        timeSlot={timeSlot}
        onTimeSlotChange={setTimeSlot}
        availabilityData={availabilityData}
        isLoading={loading}
        className={selectClasses}
      />
      
      <ProblemTypeSelector
        problemType={problemType}
        onProblemTypeChange={setProblemType}
        className={selectClasses}
      />
    </div>
  );
};

export default CalendarSection;
