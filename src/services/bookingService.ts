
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

// Interface for slot decrement parameters
interface DecrementSlotParams {
  slot_day: string;
  slot_field: string;
}

// Get all available slots
export const getAvailableSlots = async (): Promise<AvailableSlot[]> => {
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
    
    return data || [];
  } catch (error) {
    console.error("Error in getAvailableSlots:", error);
    return [];
  }
};

// Create a new appointment
export const createAppointment = async (appointmentData: AppointmentData): Promise<{ success: boolean; error?: any }> => {
  try {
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
    return 'bg-red-100 dark:bg-red-900/20'; // No availability
  } else if (totalSlots <= 2) {
    return 'bg-yellow-100 dark:bg-yellow-900/20'; // Limited availability
  }
  return ''; // Regular availability
};
