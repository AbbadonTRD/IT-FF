import React from "react";
import { Input } from "@/components/ui/input";

const NewsletterSection = () => {
  return (
    <section className="py-16 px-6 md:px-12 bg-white dark:bg-[#3a4151]">
      <div className="max-w-7xl mx-auto">
        <div className="glassmorphism p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Bleiben Sie auf dem neuesten Stand mit Tech-Einblicken
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Abonnieren Sie unseren Newsletter, um die neuesten Artikel, Tipps und Branchennachrichten direkt in Ihrem Posteingang zu erhalten.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <Input
              type="email"
              placeholder="Ihre E-Mail-Adresse"
              className="flex-grow"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
              Abonnieren
            </button>
          </div>
          
          <p className="text-muted-foreground text-sm mt-4">
            Wir respektieren Ihre Privatsphäre. Jederzeit abbestellbar.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
