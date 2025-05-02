
import React from 'react';
import { cn } from '@/lib/utils';

interface SectionDividerProps {
  position: 'top' | 'bottom';
  className?: string;
  invertColors?: boolean;
}

const SectionDivider = ({
  position,
  className,
  invertColors = false
}: SectionDividerProps) => {
  // Fixed color value as requested
  const dividerColor = "#232c3d";
  
  return (
    <div 
      className={cn(
        "w-full overflow-hidden",
        position === 'top' ? "-mt-1" : "-mb-1",
        className
      )}
    >
      {position === 'top' ? (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="w-full h-[50px] md:h-[70px]"
          style={{ transform: invertColors ? 'rotate(180deg)' : 'none' }}
        >
          <path 
            d="M1200 120L0 16.48V0h1200v120z" 
            fill={dividerColor}
            className="transition-colors duration-500"
          ></path>
        </svg>
      ) : (
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="w-full h-[50px] md:h-[70px]"
          style={{ transform: invertColors ? 'rotate(180deg)' : 'none' }}
        >
          <path 
            d="M1200 0L0 103.52V120h1200V0z" 
            fill={dividerColor}
            className="transition-colors duration-500"
          ></path>
        </svg>
      )}
    </div>
  );
};

export default SectionDivider;
