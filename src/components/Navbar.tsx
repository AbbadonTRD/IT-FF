
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import ThemeToggle from '@/components/ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    {
      name: 'Startseite',
      path: '/'
    },
    {
      name: 'Dienste',
      path: '/services'
    },
    {
      name: 'Blog',
      path: '/blog'
    },
    {
      name: 'Referenzen',
      path: '/references'
    },
    {
      name: 'Karriere',
      path: '/career'
    },
    {
      name: 'Termin buchen',
      path: '/booking'
    }
  ];

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12', 
      scrolled ? 'bg-background shadow-md' : 'bg-background/80 backdrop-blur-md'
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <NavLink to="/" className="flex items-center">
          <div className="flex items-center gap-2">
            <img 
              alt="IT-Frauenfeld Logo" 
              className="h-14 w-auto object-contain" 
              src="/lovable-uploads/0449c1c9-624d-45b2-b131-54e2cf29432c.png" 
            />
            <div>
              <span className="text-sm text-muted-foreground block">(Frauenfeld)</span>
            </div>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map(link => (
            <NavLink 
              key={link.path} 
              to={link.path} 
              className={({isActive}) => cn(
                'text-foreground hover:text-blue-400 transition-colors duration-300 link-hover text-sm font-medium tracking-wide', 
                isActive && 'text-blue-500 after:w-full'
              )}
            >
              {link.name}
            </NavLink>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Navigation Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />
          <button 
            className="text-foreground hover:text-blue-400 transition-colors" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Menü schliessen" : "Menü öffnen"}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="fixed inset-0 z-40 bg-background pt-24 px-8 md:hidden overflow-y-auto overflow-x-hidden"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <button 
              className="absolute top-6 right-6 text-foreground hover:text-blue-400 transition-colors" 
              onClick={closeMenu}
              aria-label="Menü schliessen"
            >
              <X size={24} />
            </button>
            
            <div className="flex flex-col space-y-4">
              {navLinks.map(link => (
                <NavLink 
                  key={link.path} 
                  to={link.path} 
                  className={({isActive}) => cn('text-foreground hover:text-blue-400 py-2 text-xl transition-colors duration-300', isActive && 'text-blue-500')}
                  onClick={closeMenu}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
