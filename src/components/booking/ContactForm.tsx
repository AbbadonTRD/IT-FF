
import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { MessageSquare, Loader2 } from 'lucide-react';

interface ContactFormProps {
  formData: {
    name: string;
    email: string;
    phone: string;
    location: string;
    details: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent) => void;
  serviceType?: string;
  loading?: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ 
  formData, 
  handleInputChange, 
  handleSubmit,
  serviceType,
  loading = false
}) => {
  return (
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
        
        {serviceType !== 'remote' && (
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
        )}
        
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
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Wird gesendet...
            </>
          ) : (
            'Termin anfragen'
          )}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
