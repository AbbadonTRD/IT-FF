
import { useState, useEffect } from 'react';
import { getAvailableSlots, AvailableSlot } from '@/services/bookingService';
import { toast } from '@/hooks/use-toast';

export const useAvailabilityData = () => {
  const [availabilityData, setAvailabilityData] = useState<AvailableSlot[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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

  // Fetch availability data on component mount
  useEffect(() => {
    fetchAvailabilityData();
  }, []);

  return {
    availabilityData,
    loading,
    refetchAvailabilityData: fetchAvailabilityData
  };
};
