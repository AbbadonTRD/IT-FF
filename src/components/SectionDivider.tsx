import React from 'react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/context/ThemeContext';

interface SectionDividerProps {
  position: 'top' | 'bottom';
  className?: string;
  invertColors?: boolean;
  // no need for fillColor prop anymore ↓
}

const SectionDivider = ({
  position,
  className,
  invertColors = false,
}: SectionDividerProps) => {
  return (
    <div
      className={cn(
        "w-full overflow-hidden",
        position === 'top' ? "-mt-[2px]" : "-mb-[2px]",
        className
      )}
    >
      {position === 'top' ? (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-[50px] md:h-[70px] block"
          style={{ transform: invertColors ? 'rotate(180deg)' : 'none' }}
        >
          <path
            d="M0,0 C150,90 350,0 500,50 C650,100 700,10 900,50 C1050,80 1150,20 1200,0 V120 H0 Z"
            className="fill-[hsl(var(--secondary))] transition-colors duration-500"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-[50px] md:h-[70px] block"
          style={{ transform: invertColors ? 'rotate(180deg)' : 'none' }}
        >
          <path
            d="M0,120 C150,30 350,120 500,70 C650,20 700,110 900,70 C1050,40 1150,100 1200,120 V0 H0 Z"
            className="fill-[hsl(var(--secondary))] transition-colors duration-500"
          />
        </svg>
      )}
    </div>
  );
};

export default SectionDivider;
