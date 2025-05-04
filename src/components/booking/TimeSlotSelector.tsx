
import React, { useEffect } from 'react';
import { format } from 'date-fns';
import { AvailableSlot, isHoliday } from '@/services/bookingService';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface TimeSlotSelectorProps {
  date: Date | undefined;
  timeSlot: string;
  onTimeSlotChange: (value: string) => void;
  availabilityData: AvailableSlot[];
  isLoading: boolean;
  className?: string;
}

// Available time slots
const availableTimeSlots = ['18:00 Uhr', '19:00 Uhr'];

const TimeSlotSelector: React.FC<TimeSlotSelectorProps> = ({ 
  date,
  timeSlot,
  onTimeSlotChange,
  availabilityData,
  isLoading,
  className = ""
}) => {
  useEffect(() => {
    // Log component mounting and props
    console.log("TimeSlotSelector rendered:", { date, timeSlot, availabilityCount: availabilityData.length });
  }, [date, timeSlot, availabilityData]);

  // Check if a time slot is available for the selected date
  const isTimeSlotAvailable = (time: string): boolean => {
    if (!date) return false;
    
    // Check for holiday
    if (isHoliday(date)) return false;
    
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    // If no explicit data for this date, assume available
    // This allows year-round booking even for dates not in the database
    if (!slotData) return true;
    
    if (time === '18:00 Uhr') {
      return slotData.slots_18_00 > 0;
    } else if (time === '19:00 Uhr') {
      return slotData.slots_19_00 > 0;
    }
    
    return false;
  };

  const handleTimeSlotChange = (value: string) => {
    console.log("Time slot selected:", value);
    onTimeSlotChange(value);
  };

  return (
    <div className="mb-4">
      <label className="block text-foreground font-medium mb-2">Uhrzeit wählen</label>
      <div className="relative pointer-events-auto" style={{ zIndex: 10 }}>
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/40 z-10 rounded-md">
            <div className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
        )}
        <Select 
          value={timeSlot} 
          onValueChange={handleTimeSlotChange} 
          disabled={!date || isLoading}
        >
          <SelectTrigger className={`bg-background border-blue-500/50 pointer-events-auto ${className}`}>
            <SelectValue placeholder="Wählen Sie eine Uhrzeit" />
          </SelectTrigger>
          <SelectContent className="bg-popover border-blue-500/50 z-50 pointer-events-auto">
            {availableTimeSlots.map(time => {
              const isAvailable = isTimeSlotAvailable(time);
              
              return (
                <SelectItem 
                  key={time} 
                  value={time}
                  disabled={!isAvailable}
                  className="text-base py-2.5 pointer-events-auto"
                >
                  {time} {!isAvailable ? '(Ausgebucht)' : ''}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default TimeSlotSelector;
