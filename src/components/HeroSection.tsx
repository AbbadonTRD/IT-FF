
import React from 'react';
import { MoveRight, Sparkles, Laptop, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn, SlideIn } from './ui/animated-element';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-16">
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
            <div className="flex items-center mb-4 mt-8 md:mt-0">
              <div className="z-10 bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full px-4 py-1 text-sm font-medium inline-flex items-center">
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
                src={`${import.meta.env.BASE_URL}lovable-uploads/04733265-8265-4527-80a9-29f8f3869918.png`} 
                alt="IT Support Team" 
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
          </motion.div>
        </FadeIn>
      </div>
    </div>
  );
};

export default HeroSection;
