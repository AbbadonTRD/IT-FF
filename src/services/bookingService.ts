
import { supabase } from "@/integrations/supabase/client";

// Interface for available slots
export interface AvailableSlot {
  id: string;
  day: string;
  slots_18_00: number;
  slots_19_00: number;
}

// Interface for appointment creation
export interface AppointmentData {
  name: string;
  email: string;
  phone: string;
  location?: string;
  details?: string;
  appointment_date: string;
  time_slot: string;
  problem_type: string;
  service_type: string;
}

// Swiss holidays (current and upcoming years)
export const SWISS_HOLIDAYS = [
  // Fixed holidays
  { day: 1, month: 1, name: "Neujahr" },                     // New Year's Day
  { day: 2, month: 1, name: "Berchtoldstag" },               // Berchtold's Day
  { day: 1, month: 5, name: "Tag der Arbeit" },              // Labor Day
  { day: 1, month: 8, name: "Nationalfeiertag" },            // Swiss National Day
  { day: 25, month: 12, name: "Weihnachten" },               // Christmas
  { day: 26, month: 12, name: "Stephanstag" },               // St. Stephen's Day
  
  // Add more fixed holidays as needed
  { day: 15, month: 8, name: "Maria Himmelfahrt" },          // Assumption of Mary
  { day: 1, month: 11, name: "Allerheiligen" },              // All Saints Day
  { day: 8, month: 12, name: "Mariä Empfängnis" },           // Immaculate Conception
  
  // Easter and related holidays would need special calculation
  // Add specific dates for the current and next years
  { date: "2025-04-18", name: "Karfreitag" },                // Good Friday 2025
  { date: "2025-04-21", name: "Ostermontag" },               // Easter Monday 2025
  { date: "2025-05-29", name: "Auffahrt" },                  // Ascension Day 2025
  { date: "2025-06-09", name: "Pfingstmontag" },             // Whit Monday 2025
  { date: "2025-06-19", name: "Fronleichnam" },              // Corpus Christi 2025
  
  { date: "2026-04-03", name: "Karfreitag" },                // Good Friday 2026
  { date: "2026-04-06", name: "Ostermontag" },               // Easter Monday 2026
  { date: "2026-05-14", name: "Auffahrt" },                  // Ascension Day 2026
  { date: "2026-05-25", name: "Pfingstmontag" },             // Whit Monday 2026
  { date: "2026-06-04", name: "Fronleichnam" },              // Corpus Christi 2026
  
  { date: "2027-03-26", name: "Karfreitag" },                // Good Friday 2027
  { date: "2027-03-29", name: "Ostermontag" },               // Easter Monday 2027
  { date: "2027-05-06", name: "Auffahrt" },                  // Ascension Day 2027
  { date: "2027-05-17", name: "Pfingstmontag" },             // Whit Monday 2027
  { date: "2027-05-27", name: "Fronleichnam" },              // Corpus Christi 2027
];

// Check if a date is a holiday
export const isHoliday = (date: Date): boolean => {
  const day = date.getDate();
  const month = date.getMonth() + 1; // JavaScript months are 0-indexed
  const dateString = format(date, 'yyyy-MM-dd');
  
  // Check for fixed holidays (day and month)
  const isFixedHoliday = SWISS_HOLIDAYS.some(holiday => 
    'day' in holiday && 'month' in holiday && 
    holiday.day === day && holiday.month === month
  );
  
  // Check for specific date holidays
  const isSpecificDateHoliday = SWISS_HOLIDAYS.some(holiday => 
    'date' in holiday && holiday.date === dateString
  );
  
  return isFixedHoliday || isSpecificDateHoliday;
};

// Helper function to format date to YYYY-MM-DD
export const format = (date: Date, formatString: string): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  if (formatString === 'yyyy-MM-dd') {
    return `${year}-${month}-${day}`;
  }
  
  // For other format strings, you might want to use date-fns
  return `${year}-${month}-${day}`;
};

// Get all available slots
export const getAvailableSlots = async (): Promise<AvailableSlot[]> => {
  console.log("Fetching available slots from database");
  try {
    const { data, error } = await supabase
      .from('available_slots')
      .select('*')
      .gte('day', new Date().toISOString().split('T')[0])
      .order('day');
    
    if (error) {
      console.error("Error fetching available slots:", error);
      throw error;
    }
    
    console.log(`Retrieved ${data?.length || 0} slot records from database`);
    return data || [];
  } catch (error) {
    console.error("Error in getAvailableSlots:", error);
    return [];
  }
};

// Create a new appointment
export const createAppointment = async (appointmentData: AppointmentData): Promise<{ success: boolean; error?: any }> => {
  try {
    console.log("Creating appointment:", appointmentData);
    // Insert the appointment
    const { error: appointmentError } = await supabase
      .from('appointments')
      .insert(appointmentData);
    
    if (appointmentError) {
      console.error("Error creating appointment:", appointmentError);
      return { success: false, error: appointmentError };
    }
    
    // Get the slot field name based on the time
    let slotField = '';
    if (appointmentData.time_slot === '18:00 Uhr') {
      slotField = 'slots_18_00';
    } else if (appointmentData.time_slot === '19:00 Uhr') {
      slotField = 'slots_19_00';
    }
    
    // Update available slots if we have a valid slot field
    if (slotField) {
      // Use direct update instead of RPC to avoid TypeScript issues
      // First get current slot value
      const { data: slotData, error: fetchError } = await supabase
        .from('available_slots')
        .select(slotField)
        .eq('day', appointmentData.appointment_date)
        .single();
      
      if (fetchError) {
        console.error("Error fetching slot data:", fetchError);
        return { success: true }; // Continue as the appointment was created
      }
      
      if (slotData && slotData[slotField] > 0) {
        // Create an update object with the decremented slot value
        const updateData: Record<string, number> = {};
        updateData[slotField] = slotData[slotField] - 1;
        
        // Update the slot
        const { error: updateError } = await supabase
          .from('available_slots')
          .update(updateData)
          .eq('day', appointmentData.appointment_date);
        
        if (updateError) {
          console.error("Error updating available slot:", updateError);
        }
      }
    }
    
    console.log("Appointment created successfully");
    return { success: true };
  } catch (error) {
    console.error("Error in createAppointment:", error);
    return { success: false, error };
  }
};

// Function to get availability color for a specific day
export const getAvailabilityColor = (slots18: number, slots19: number): string => {
  const totalSlots = slots18 + slots19;
  
  if (totalSlots <= 0) {
    return 'bg-red-200 dark:bg-red-800/30 text-red-800 dark:text-red-200'; // No availability
  } else if (totalSlots <= 2) {
    return 'bg-amber-100 dark:bg-amber-800/20 text-amber-800 dark:text-amber-200'; // Limited availability
  }
  return ''; // Regular availability
};
