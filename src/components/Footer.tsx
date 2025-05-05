
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src="/lovable-uploads/0449c1c9-624d-45b2-b131-54e2cf29432c.png" 
                alt="IT-Frauenfeld Logo" 
                className="h-14 w-auto object-contain" 
              />
              <div>
                <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  IT-<span className="text-foreground">Frauenfeld</span>
                </h2>
                <span className="text-sm text-muted-foreground">(Frauenfeld)</span>
              </div>
            </div>
            <p className="text-muted-foreground max-w-md break-words">
              Professioneller IT-Support für Unternehmen und Privatpersonen. Wir lösen technische Probleme schnell und effizient.
            </p>
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="Besuchen Sie uns auf Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="Besuchen Sie uns auf Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                aria-label="Besuchen Sie uns auf LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-foreground font-medium mb-4 pb-2 border-b border-border">
              Schnellzugriff
            </h3>
            <ul className="space-y-2">
              <li>
                <NavLink 
                  to="/" 
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Startseite
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/services" 
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Dienstleistungen
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/blog" 
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/references" 
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Referenzen
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/career" 
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Karriere
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/booking" 
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Termin buchen
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-foreground font-medium mb-4 pb-2 border-b border-border">
              Kontakt
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-muted-foreground">
                <Phone size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span>+41 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-3 text-muted-foreground">
                <Mail size={16} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <span>info@it-frauenfeld.ch</span>
              </li>
              <li className="flex items-start space-x-3 text-muted-foreground">
                <MapPin size={16} className="text-blue-600 dark:text-blue-400 mt-1 flex-shrink-0" />
                <span className="break-words">Bahnhofstrasse 123, 8500 Frauenfeld, Schweiz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} IT-Frauenfeld. Alle Rechte vorbehalten.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors">
              Datenschutzerklärung
            </Link>
            <Link to="/terms" className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 text-sm transition-colors">
              Nutzungsbedingungen
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
