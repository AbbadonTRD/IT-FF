
import React from 'react';
import { format } from 'date-fns';
import { AvailableSlot } from '@/services/bookingService';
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
  // Check if a time slot is available for the selected date
  const isTimeSlotAvailable = (time: string): boolean => {
    if (!date) return false;
    
    const dateString = format(date, 'yyyy-MM-dd');
    const slotData = availabilityData.find(slot => slot.day === dateString);
    
    if (!slotData) return true; // No data means we don't know yet
    
    if (time === '18:00 Uhr') {
      return slotData.slots_18_00 > 0;
    } else if (time === '19:00 Uhr') {
      return slotData.slots_19_00 > 0;
    }
    
    return false;
  };

  return (
    <div className="mb-4">
      <label className="block text-foreground font-medium mb-2">Uhrzeit wählen</label>
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/40 z-10 rounded-md">
            <div className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
          </div>
        )}
        <Select 
          value={timeSlot} 
          onValueChange={onTimeSlotChange} 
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
                  className="text-base py-2.5"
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
