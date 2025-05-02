
import React, { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CalendarClock, MessageSquare, Phone } from 'lucide-react';
import { format } from 'date-fns';
import { de } from 'date-fns/locale'; // Import from locale
import { toast } from '@/hooks/use-toast';

const availableTimeSlots = [
  '9:00 Uhr', '10:00 Uhr', '11:00 Uhr', '12:00 Uhr',
  '13:00 Uhr', '14:00 Uhr', '15:00 Uhr', '16:00 Uhr',
  '17:00 Uhr', '18:00 Uhr', '19:00 Uhr'
];

const problemTypes = [
  'PC Problem', 'Netzwerkstörung', 'Software Installation', 'Hardware Reparatur',
  'Virenentfernung', 'Datenrettung', 'Smart Home Setup', 'Allgemeine Beratung',
  'Andere'
];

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
      <div className="glassmorphism p-6 animate-fade-in">
        <div className="flex items-center space-x-2 mb-4">
          <CalendarClock className="h-5 w-5 text-blue-500" />
          <h3 className="text-xl font-medium">Datum & Uhrzeit wählen</h3>
        </div>
        
        <div className="calendar-container pointer-events-auto">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            locale={de}
            disabled={(date) => date < new Date() || date > new Date(new Date().setMonth(new Date().getMonth() + 6))}
            className="rounded-md border border-blue-500/50 bg-background"
          />
        </div>
        
        <div className="mt-6">
          <label className="block text-foreground mb-2">Uhrzeit wählen</label>
          <Select value={timeSlot} onValueChange={setTimeSlot}>
            <SelectTrigger className="bg-background border-blue-500/50">
              <SelectValue placeholder="Wählen Sie eine Uhrzeit" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-blue-500/50">
              {availableTimeSlots.map(time => (
                <SelectItem key={time} value={time}>{time}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="mt-4">
          <label className="block text-foreground mb-2">Problem-Typ</label>
          <Select value={problemType} onValueChange={setProblemType}>
            <SelectTrigger className="bg-background border-blue-500/50">
              <SelectValue placeholder="Wählen Sie einen Problem-Typ" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-blue-500/50">
              {problemTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="glassmorphism p-6 animate-fade-in animation-delay-100">
        <div className="flex items-center space-x-2 mb-4">
          <MessageSquare className="h-5 w-5 text-blue-500" />
          <h3 className="text-xl font-medium">Kontaktinformationen</h3>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-foreground mb-1">Name</label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="bg-input border-blue-500/50"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-foreground mb-1">E-Mail</label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="bg-input border-blue-500/50"
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-foreground mb-1">Telefon</label>
            <Input
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              className="bg-input border-blue-500/50"
            />
          </div>
          
          <div>
            <label htmlFor="location" className="block text-foreground mb-1">Adresse</label>
            <Input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
              className="bg-input border-blue-500/50"
            />
          </div>
          
          <div>
            <label htmlFor="details" className="block text-foreground mb-1">Problem Details</label>
            <Textarea
              id="details"
              name="details"
              rows={3}
              value={formData.details}
              onChange={handleInputChange}
              className="bg-input border-blue-500/50"
              placeholder="Bitte beschreiben Sie Ihr Problem oder Ihre Anforderungen"
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            Termin anfragen
          </Button>
        </form>
      </div>
    </div>
  );
};

export default BookingCalendar;
