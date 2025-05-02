
import React, { useEffect, useRef } from 'react';
import { MoveRight, Sparkles, Laptop, Shield, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn, SlideIn } from './ui/animated-element';
import { motion } from 'framer-motion';

const HeroSection = () => {
  const backgroundRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!backgroundRef.current) return;
      
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      backgroundRef.current.style.transform = `translate(${x * -15}px, ${y * -15}px)`;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Elements */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 z-0 transition-transform duration-500 ease-out"
        style={{ willChange: 'transform' }}
      >
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-blue-400/5 rounded-full blur-3xl"></div>
      </div>
      
      {/* Decorative Elements */}
      <motion.div 
        className="absolute top-1/4 left-20 hidden lg:block"
        animate={{ 
          y: [0, 10, 0], 
          rotate: [0, 5, 0] 
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 5, 
          ease: "easeInOut" 
        }}
      >
        <Laptop className="h-12 w-12 text-blue-500/30" />
      </motion.div>
      
      <motion.div 
        className="absolute bottom-1/4 right-20 hidden lg:block"
        animate={{ 
          y: [0, -10, 0], 
          rotate: [0, -5, 0] 
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 6, 
          ease: "easeInOut" 
        }}
      >
        <Shield className="h-16 w-16 text-blue-500/30" />
      </motion.div>
      
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
        <div className="flex flex-col items-center md:items-start md:w-1/2">
          <SlideIn delay={1}>
            <div className="flex items-center mb-4">
              <div className="bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full px-4 py-1 text-sm font-medium inline-flex items-center">
                <Sparkles className="h-3.5 w-3.5 mr-1" />
                IT Support Frauenfeld & Umgebung
              </div>
            </div>
          </SlideIn>
            
          <FadeIn delay={2}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-glow mb-6 text-center md:text-left">
              Ihr lokaler <span className="text-blue-600 dark:text-blue-500">IT Support</span> Experte
            </h1>
          </FadeIn>
            
          <FadeIn delay={3}>
            <p className="text-xl text-muted-foreground mb-8 text-center md:text-left">
              Von Netzwerkproblemen bis zum PC-Aufbau, Softwareproblemen bis hin zu kompletten IT-Lösungen.
              Wir lösen alle Ihre Technologieprobleme.
            </p>
          </FadeIn>
            
          <FadeIn delay={4} className="w-full flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link
              to="/booking"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow"
            >
              Hilfe anfordern
              <MoveRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/services"
              className="bg-transparent border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center"
            >
              Unsere Dienste
            </Link>
          </FadeIn>
        </div>

        {/* 3D Element / Image */}
        <FadeIn delay={5} className="mt-12 md:mt-0 md:w-1/2 flex justify-center">
          <motion.div
            className="relative w-full max-w-md"
            animate={{ 
              y: [0, -10, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 5,
              ease: "easeInOut"
            }}
          >
            <div className="relative w-full aspect-square">
              <img 
                src="/public/lovable-uploads/5964f950-36a7-430c-a887-4eea91ad4973.png" 
                alt="IT Support" 
                className="w-full h-full object-contain rounded-xl"
              />
              
              <motion.div 
                className="absolute -top-6 -right-6 bg-blue-500 rounded-full p-3 shadow-lg"
                animate={{ 
                  rotate: [0, 10, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  ease: "easeInOut"
                }}
              >
                <Phone className="h-6 w-6 text-white" />
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-4 left-10 bg-white dark:bg-blue-900 rounded-xl p-4 shadow-lg"
                animate={{ 
                  x: [0, 5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut"
                }}
              >
                <p className="font-medium text-sm">
                  +41 123 456 789
                </p>
              </motion.div>
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </div>
  );
};

export default HeroSection;
