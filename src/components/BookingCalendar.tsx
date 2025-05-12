import React, { useState } from "react";
import { format } from "date-fns";
import { de } from "date-fns/locale";
import { toast } from "@/hooks/use-toast";
import CalendarSection from "./booking/CalendarSection";
import ContactForm from "./booking/ContactForm";
import ServiceTypeSelection from "./booking/ServiceTypeSelection";
import RemoteSupportOptions from "./booking/RemoteSupportOptions";
import { createAppointment, AppointmentData } from "@/services/bookingService";
import { supabase } from "@/integrations/supabase/client";

const BookingCalendar = () => {
  const [currentStep, setCurrentStep] = useState<
    "service-type" | "download-tools" | "calendar"
  >("service-type");
  const [serviceType, setServiceType] = useState<string>("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [timeSlot, setTimeSlot] = useState<string>("");
  const [problemType, setProblemType] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    details: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !timeSlot || !problemType) {
      toast({
        title: "Fehlende Informationen",
        description:
          "Bitte wählen Sie ein Datum, eine Uhrzeit und einen Problem-Typ",
        variant: "destructive",
      });
      return;
    }

    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Fehlende Kontaktdaten",
        description: "Bitte füllen Sie alle erforderlichen Kontaktfelder aus",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Format the date for storing in the database
      const formattedDate = format(date, "yyyy-MM-dd");

      // Prepare appointment data
      const appointmentData: AppointmentData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: serviceType === "remote" ? "Remote" : formData.location,
        details: formData.details,
        appointment_date: formattedDate,
        time_slot: timeSlot,
        problem_type: problemType,
        service_type: serviceType,
      };

      // Create the appointment in Supabase
      const { success, error } = await createAppointment(appointmentData);

      if (!success) {
        throw new Error(error?.message || "Failed to create appointment");
      }
      console.log(appointmentData);

      await fetch("http://localhost:3000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          problemType,
          date: formattedDate,
          timeSlot,
          serviceType,
        }),
      });

      toast({
        title: "Termin-Anfrage gesendet!",
        description: `Wir werden Sie bald kontaktieren, um Ihren ${serviceType === "remote" ? "Remote-Support" : "Vor-Ort"}-Termin für ${problemType} am ${format(date, "dd. MMMM yyyy", { locale: de })} um ${timeSlot} zu bestätigen.`,
      });

      // Reset form
      setCurrentStep("service-type");
      setServiceType("");
      setDate(undefined);
      setTimeSlot("");
      setProblemType("");
      setFormData({
        name: "",
        email: "",
        phone: "",
        location: "",
        details: "",
      });
    } catch (error) {
      console.error("Error submitting booking:", error);
      toast({
        title: "Fehler",
        description:
          "Es gab ein Problem bei der Übermittlung Ihrer Anfrage. Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleServiceTypeNext = () => {
    if (serviceType === "remote") {
      setCurrentStep("download-tools");
    } else {
      setCurrentStep("calendar");
    }
  };

  const handleToolsDownloadNext = () => {
    setCurrentStep("calendar");
  };

  // Show different components based on the current step
  if (currentStep === "service-type") {
    return (
      <div className="max-w-2xl mx-auto">
        <ServiceTypeSelection
          selectedType={serviceType}
          setSelectedType={setServiceType}
          onContinue={handleServiceTypeNext}
        />
      </div>
    );
  }

  if (currentStep === "download-tools") {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="glassmorphism p-6">
          <h3 className="text-xl font-medium text-foreground mb-4">
            Remote-Support Tools herunterladen
          </h3>
          <p className="text-muted-foreground mb-6">
            Um den Remote-Support zu ermöglichen, laden Sie bitte eine der
            folgenden Anwendungen herunter:
          </p>

          <RemoteSupportOptions />

          <div className="mt-6">
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors"
              onClick={handleToolsDownloadNext}
            >
              Ich habe die Software installiert, weiter zum Terminbuchen
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <CalendarSection
        date={date}
        setDate={setDate}
        timeSlot={timeSlot}
        setTimeSlot={setTimeSlot}
        problemType={problemType}
        setProblemType={setProblemType}
      />

      <ContactForm
        formData={formData}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        serviceType={serviceType}
        loading={loading}
      />
    </div>
  );
};

export default BookingCalendar;
