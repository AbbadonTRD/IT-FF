
import React, { useEffect } from 'react';
import { format, isEqual, isWeekend, isToday, isSunday, addYears } from 'date-fns';
import { de } from 'date-fns/locale';
import { Calendar } from '@/components/ui/calendar';
import { Info, CalendarIcon } from 'lucide-react';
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
    console.log("DateSelector rendered:", { 
      availabilityDataLength: availabilityData.length, 
      isLoading, 
      selectedDate: date 
    });
  }, [availabilityData, isLoading, date]);

  // Function to check if a day is fully booked
  const isFullyBooked = (date: Date): boolean => {
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    if (!slotData) return false;
    
    return slotData.slots_18_00 <= 0 && slotData.slots_19_00 <= 0;
  };

  // Get availability color for a date from real database data only
  const getDateAvailabilityColor = (date: Date): string => {
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    if (!slotData) {
      return ''; // No color for dates not in database
    }
    
    // Only show red for fully booked dates
    if (slotData.slots_18_00 <= 0 && slotData.slots_19_00 <= 0) {
      return 'bg-red-200 dark:bg-red-800/30 text-red-800 dark:text-red-200';
    }
    
    return ''; // Default - no special color
  };

  // Custom day renderer for the calendar
  const renderDay = (day: Date, selectedDate: Date | undefined): JSX.Element => {
    const dateString = format(day, 'd');
    const isSelected = selectedDate && isEqual(day, selectedDate);
    
    // Add availability color classes
    const availabilityColor = getDateAvailabilityColor(day);
    const isTodayDate = isToday(day);
    
    return (
      <div className={`h-9 w-9 rounded-full flex items-center justify-center
        ${isSelected ? 'bg-primary text-primary-foreground ring-2 ring-primary' : availabilityColor}
        ${isTodayDate && !isSelected ? 'ring-2 ring-blue-500 font-bold' : ''}
        hover:bg-blue-100 dark:hover:bg-blue-800/30 transition-colors
        pointer-events-auto cursor-pointer`}>
        {dateString}
      </div>
    );
  };

  const handleSelectDate = (date: Date | undefined) => {
    console.log("Date selected in DateSelector:", date);
    onDateChange(date);
  };

  // Calculate start date (today) and end date (2 years from now)
  const today = new Date();
  const twoYearsLater = addYears(today, 2);

  return (
    <div className="mb-6">
      <label className="block text-foreground font-medium mb-2">Datum wählen</label>
      
      <div className="calendar-container" style={{ position: 'relative' }}>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/40 z-[100] rounded-md">
            <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
        )}
        
        <div className="glassmorphism p-4 rounded-lg border border-blue-500/30 shadow-lg" style={{ position: 'relative', zIndex: 60 }}>
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleSelectDate}
            locale={de}
            disabled={(date) => {
              // Disable dates before today, after 2 years later, or Sundays
              return date < today || 
                    date > twoYearsLater || 
                    isSunday(date) || 
                    isFullyBooked(date);
            }}
            className="rounded-md w-full pointer-events-auto"
            style={{ zIndex: 70 }}
            components={{
              Day: ({ date: dayDate, selected }) => renderDay(dayDate, selected ? new Date(selected) : undefined)
            }}
            showOutsideDays={true}
          />
        </div>

        <div className="mt-4 flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-muted-foreground">
          <div className="flex items-center">
            <div className="h-3 w-3 rounded-full bg-red-200 dark:bg-red-800/30 mr-1.5"></div>
            <span>Ausgebucht</span>
          </div>
          <div className="flex items-center">
            <div className="h-3 w-3 rounded-full ring-2 ring-blue-500 mr-1.5"></div>
            <span>Heute</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateSelector;
