
import { useState, useEffect } from 'react';
import { getAvailableSlots, AvailableSlot } from '@/services/bookingService';
import { toast } from '@/hooks/use-toast';

export const useAvailabilityData = () => {
  const [availabilityData, setAvailabilityData] = useState<AvailableSlot[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const [lastFetch, setLastFetch] = useState<Date>(new Date());

  const fetchAvailabilityData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      console.log("Fetching availability data...");
      const data = await getAvailableSlots();
      console.log("Fetched availability data:", data);
      
      // Update the data and last fetch time
      setAvailabilityData(data);
      setLastFetch(new Date());
    } catch (error) {
      console.error("Error fetching availability data:", error);
      setError(error instanceof Error ? error : new Error('Unknown error fetching availability data'));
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
    console.log("useAvailabilityData hook mounted");
    fetchAvailabilityData();
    
    // Set up periodic refresh every 5 minutes
    const refreshInterval = setInterval(() => {
      console.log("Refreshing availability data...");
      fetchAvailabilityData();
    }, 5 * 60 * 1000);
    
    return () => {
      clearInterval(refreshInterval);
    };
  }, []);

  return {
    availabilityData,
    loading,
    error,
    lastFetch,
    refetchAvailabilityData: fetchAvailabilityData
  };
};
