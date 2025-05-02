
import { useIsMobile } from '@/hooks/use-mobile';
import React from 'react';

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
  serviceType: string;
  loading: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({
  formData,
  handleInputChange,
  handleSubmit,
  serviceType,
  loading
}) => {
  const isMobile = useIsMobile();

  // Enhanced input styles for better mobile readability
  const inputClasses = `w-full border border-blue-500/30 rounded-lg bg-background p-3 
    ${isMobile ? 'text-base min-h-[48px]' : 'text-sm'} 
    focus:outline-none focus:ring-2 focus:ring-blue-500/50`;

  // Improved button style for better visibility
  const buttonClasses = `w-full bg-blue-600 hover:bg-blue-700 text-white 
    ${isMobile ? 'text-lg py-3.5' : 'text-base py-3'} 
    rounded-lg transition-colors font-medium shadow-md`;

  return (
    <div className="glassmorphism p-4 md:p-6 animate-fade-in">
      <h3 className="text-xl font-medium text-foreground mb-4">Ihre Kontaktdaten</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-foreground font-medium mb-1">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className={inputClasses}
            placeholder="Vollständiger Name"
          />
        </div>
        
        <div>
          <label htmlFor="email" className="block text-foreground font-medium mb-1">E-Mail *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className={inputClasses}
            placeholder="Ihre E-Mail Adresse"
          />
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-foreground font-medium mb-1">Telefonnummer *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
            className={inputClasses}
            placeholder="Für eventuelle Rückfragen"
          />
        </div>
        
        {serviceType === 'onsite' && (
          <div>
            <label htmlFor="location" className="block text-foreground font-medium mb-1">Adresse</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className={inputClasses}
              placeholder="Straße, Hausnummer, PLZ, Ort"
            />
          </div>
        )}
        
        <div>
          <label htmlFor="details" className="block text-foreground font-medium mb-1">Details zum Problem</label>
          <textarea
            id="details"
            name="details"
            value={formData.details}
            onChange={handleInputChange}
            rows={4}
            className={`${inputClasses} resize-none`}
            placeholder="Beschreiben Sie Ihr Problem genauer..."
          ></textarea>
        </div>
        
        <div className="pt-2">
          <button
            type="submit"
            className={buttonClasses}
            disabled={loading}
          >
            {loading ? 'Wird gesendet...' : 'Termin anfragen'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
