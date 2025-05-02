
import React from 'react';
import { motion, MotionProps } from 'framer-motion';

interface AnimatedElementProps extends MotionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const FadeIn: React.FC<AnimatedElementProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const SlideIn: React.FC<AnimatedElementProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const ScaleIn: React.FC<AnimatedElementProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const AnimatedPage: React.FC<AnimatedElementProps> = ({ 
  children, 
  className = "", 
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// Enhanced animations for improved transitions
export const FadeInUp: React.FC<AnimatedElementProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.7, 
        delay: delay * 0.1,
        ease: [0.25, 0.1, 0.25, 1] 
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const SlideInRight: React.FC<AnimatedElementProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: delay * 0.1,
        ease: "easeOut"
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const BounceFadeIn: React.FC<AnimatedElementProps> = ({ 
  children, 
  className = "", 
  delay = 0,
  ...props 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 15,
        delay: delay * 0.1
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

