
import React, { useState } from 'react';
import { format } from 'date-fns';
import { de } from 'date-fns/locale';
import { toast } from '@/hooks/use-toast';
import CalendarSection from './booking/CalendarSection';
import ContactForm from './booking/ContactForm';

const BookingCalendar = () => {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [timeSlot, setTimeSlot] = useState<string>('');
  const [problemType, setProblemType] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    details: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date || !timeSlot || !problemType) {
      toast({
        title: "Fehlende Informationen",
        description: "Bitte wählen Sie ein Datum, eine Uhrzeit und einen Problem-Typ",
        variant: "destructive"
      });
      return;
    }

    // Here you would normally send the data to your backend
    console.log({
      date: date ? format(date, 'yyyy-MM-dd') : '',
      timeSlot,
      problemType,
      ...formData
    });

    toast({
      title: "Termin-Anfrage gesendet!",
      description: `Wir werden Sie bald kontaktieren, um Ihren ${problemType}-Termin am ${format(date, 'dd. MMMM yyyy', { locale: de })} um ${timeSlot} zu bestätigen.`,
    });

    // Reset form
    setDate(undefined);
    setTimeSlot('');
    setProblemType('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      details: ''
    });
  };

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
      />
    </div>
  );
};

export default BookingCalendar;
