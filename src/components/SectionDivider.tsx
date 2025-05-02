
import React from 'react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/context/ThemeContext';

interface SectionDividerProps {
  position: 'top' | 'bottom';
  className?: string;
  invertColors?: boolean;
  fillColor?: string;
}

const SectionDivider = ({
  position,
  className,
  invertColors = false,
  fillColor
}: SectionDividerProps) => {
  const { theme } = useTheme();
  
  // Default fill color based on theme if not provided
  const defaultFillColor = theme === 'dark' ? "#232c3d" : "#f1f5f9"; // Updated dark theme color
  const actualFillColor = fillColor || defaultFillColor;
  
  return (
    <div 
      className={cn(
        "w-full overflow-hidden",
        position === 'top' ? "-mt-[2px]" : "-mb-[2px]", // Fixed margin to eliminate any gaps
        className
      )}
    >
      {position === 'top' ? (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="w-full h-[50px] md:h-[70px]"
          style={{ transform: invertColors ? 'rotate(180deg)' : 'none', display: 'block' }} // Added display: block to remove white space
        >
          <path 
            d="M0,0 C150,90 350,0 500,50 C650,100 700,10 900,50 C1050,80 1150,20 1200,0 V120 H0 Z" 
            fill={actualFillColor}
            className="transition-colors duration-500"
          ></path>
        </svg>
      ) : (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="w-full h-[50px] md:h-[70px]"
          style={{ transform: invertColors ? 'rotate(180deg)' : 'none', display: 'block' }} // Added display: block to remove white space
        >
          <path 
            d="M0,120 C150,30 350,120 500,70 C650,20 700,110 900,70 C1050,40 1150,100 1200,120 V0 H0 Z" 
            fill={actualFillColor}
            className="transition-colors duration-500"
          ></path>
        </svg>
      )}
    </div>
  );
};

export default SectionDivider;
