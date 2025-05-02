
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import ThemeToggle from '@/components/ThemeToggle';
import { motion } from 'framer-motion';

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
    { name: 'Startseite', path: '/' },
    { name: 'Dienste', path: '/services' },
    { name: 'Blog', path: '/blog' },
    { name: 'Referenzen', path: '/references' },
    { name: 'Termin buchen', path: '/booking' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12',
        scrolled ? 'glassmorphism bg-opacity-80' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <NavLink to="/" className="flex items-center">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">Tech<span className="text-black dark:text-white">SOS</span></span>
        </NavLink>

        {/* Contact Phone */}
        <div className="hidden lg:flex items-center bg-blue-600/10 dark:bg-blue-600/20 px-3 py-1.5 rounded-full">
          <Phone className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2" />
          <span className="text-sm font-medium text-blue-600 dark:text-blue-400">+41 123 456 789</span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-foreground hover:text-blue-400 transition-colors duration-300 link-hover text-sm font-medium tracking-wide',
                  isActive && 'text-blue-500 after:w-full'
                )
              }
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
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <motion.div
        className={cn(
          'fixed inset-0 z-40 glassmorphism pt-24 px-8 transition-all duration-300 ease-in-out transform md:hidden',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        initial={false}
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: { x: 0, opacity: 1 },
          closed: { x: "100%", opacity: 0 },
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                cn(
                  'text-foreground hover:text-blue-400 py-2 text-xl transition-colors duration-300',
                  isActive && 'text-blue-500'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          <div className="py-3 mt-4 border-t border-blue-200/10 flex items-center">
            <Phone className="h-5 w-5 text-blue-500 mr-3" />
            <a href="tel:+41123456789" className="text-lg font-medium">
              +41 123 456 789
            </a>
          </div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;
