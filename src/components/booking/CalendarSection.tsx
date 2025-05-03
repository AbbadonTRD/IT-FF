
import React, { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';
import { getAvailableSlots, AvailableSlot } from '@/services/bookingService';
import { useIsMobile } from '@/hooks/use-mobile';
import DateSelector from './DateSelector';
import TimeSlotSelector from './TimeSlotSelector';
import ProblemTypeSelector from './ProblemTypeSelector';
import { toast } from '@/hooks/use-toast';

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
  const [availabilityData, setAvailabilityData] = useState<AvailableSlot[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const isMobile = useIsMobile();

  // Fetch availability data on component mount
  useEffect(() => {
    fetchAvailabilityData();
  }, []);

  // Function to fetch availability data
  const fetchAvailabilityData = async () => {
    setLoading(true);
    try {
      const data = await getAvailableSlots();
      console.log("Fetched availability data:", data);
      setAvailabilityData(data);
    } catch (error) {
      console.error("Error fetching availability data:", error);
      toast({
        title: "Fehler",
        description: "Die Verfügbarkeitsdaten konnten nicht geladen werden. Bitte versuchen Sie es später erneut.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // Reset time slot if it's not available for the selected date
  useEffect(() => {
    if (date && timeSlot) {
      const dateStr = date.toISOString().split('T')[0];
      const slotData = availabilityData.find(slot => slot.day === dateStr);
      
      if (slotData) {
        if (timeSlot === '18:00 Uhr' && slotData.slots_18_00 <= 0) {
          setTimeSlot('');
        } else if (timeSlot === '19:00 Uhr' && slotData.slots_19_00 <= 0) {
          setTimeSlot('');
        }
      }
    }
  }, [date, timeSlot, availabilityData, setTimeSlot]);

  const handleDateSelect = (newDate: Date | undefined) => {
    setDate(newDate);
    // Reset time slot when date changes
    setTimeSlot('');
  };

  // Use different styles for desktop and mobile
  const selectClasses = isMobile
    ? "text-base py-3 px-4 h-auto"
    : "";

  return (
    <div className="glassmorphism p-4 md:p-6 animate-fade-in">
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
