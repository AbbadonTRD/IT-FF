
import React, { useEffect } from 'react';
import { format, isEqual, isWeekend, isToday, isSunday } from 'date-fns';
import { de } from 'date-fns/locale';
import { Calendar } from '@/components/ui/calendar';
import { Info } from 'lucide-react';
import { AvailableSlot, getAvailabilityColor, isHoliday } from '@/services/bookingService';

interface DateSelectorProps {
  date: Date | undefined;
  onDateChange: (date: Date | undefined) => void;
  availabilityData: AvailableSlot[];
  isLoading: boolean;
}

const DateSelector: React.FC<DateSelectorProps> = ({ 
  date, 
  onDateChange,
  availabilityData,
  isLoading
}) => {
  useEffect(() => {
    // Log to verify component mounts and props
    console.log("DateSelector rendered:", { availabilityData, isLoading, selectedDate: date });
  }, [availabilityData, isLoading, date]);

  // Function to check if a day is fully booked
  const isFullyBooked = (date: Date): boolean => {
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    if (!slotData) return false;
    
    return slotData.slots_18_00 <= 0 && slotData.slots_19_00 <= 0;
  };

  // Get availability color for a date
  const getDateAvailabilityColor = (date: Date): string => {
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    // Check if it's a holiday
    if (isHoliday(date)) {
      return 'bg-red-100 dark:bg-red-900/20'; // Holiday - no availability
    }
    
    if (!slotData) {
      // For dates not in database, defaults based on day
      if (isWeekend(date) && !isSunday(date)) {
        return 'bg-yellow-100 dark:bg-yellow-900/20'; // Limited availability on Saturdays
      }
      return ''; // Regular availability for non-specified dates
    }
    
    return getAvailabilityColor(slotData.slots_18_00, slotData.slots_19_00);
  };

  // Custom day renderer for the calendar
  const renderDay = (day: Date, selectedDate: Date | undefined): JSX.Element => {
    const dateString = format(day, 'd');
    const isSelected = selectedDate && isEqual(day, selectedDate);
    
    // Add availability color classes
    const availabilityColor = getDateAvailabilityColor(day);
    const isTodayDate = isToday(day);
    
    return (
      <div className={`h-full w-full flex items-center justify-center rounded-full
        ${isSelected ? 'bg-primary text-primary-foreground' : availabilityColor}
        ${isTodayDate && !isSelected ? 'ring-2 ring-primary' : ''}
        pointer-events-auto`}>
        {dateString}
      </div>
    );
  };

  const handleSelectDate = (date: Date | undefined) => {
    console.log("Date selected:", date);
    onDateChange(date);
  };

  return (
    <div className="mb-6">
      <label className="block text-foreground font-medium mb-2">Datum wählen</label>
      
      <div className={`calendar-container pointer-events-auto relative ${isLoading ? 'opacity-60' : ''}`} style={{ zIndex: 30 }}>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/40 z-40 rounded-md">
            <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
        )}
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleSelectDate}
          locale={de}
          disabled={(date) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const sixMonthsLater = new Date();
            sixMonthsLater.setMonth(sixMonthsLater.getMonth() + 24); // Extended to 2 years
            
            return date < today || date > sixMonthsLater || isSunday(date) || (isFullyBooked(date) && isHoliday(date));
          }}
          className="rounded-md border border-blue-500/50 bg-background w-full pointer-events-auto z-20"
          components={{
            Day: ({ date: dayDate, selected }) => renderDay(dayDate, selected ? new Date(selected) : undefined)
          }}
        />

        <div className="mt-2 flex items-center text-sm text-muted-foreground">
          <Info className="h-4 w-4 mr-1" />
          <span>Hinweis: Gelb = begrenzte Verfügbarkeit, Rot = ausgebucht/Feiertag, Sonntags geschlossen</span>
        </div>
      </div>
    </div>
  );
};

export default DateSelector;
