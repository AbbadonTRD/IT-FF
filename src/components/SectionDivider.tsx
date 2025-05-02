
import React from 'react';
import { cn } from '@/lib/utils';

interface SectionDividerProps {
  position: 'top' | 'bottom';
  fillColor?: string;
  className?: string;
  inverted?: boolean;
}

const SectionDivider = ({
  position,
  fillColor = 'currentColor',
  className,
  inverted = false
}: SectionDividerProps) => {
  return (
    <div 
      className={cn(
        "w-full overflow-hidden",
        position === 'top' ? "-mt-1" : "-mb-1",
        className
      )}
      style={{ color: fillColor }}
    >
      <svg
        preserveAspectRatio="none"
        viewBox="0 0 1440 100"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "w-full h-[50px] md:h-[100px]",
          inverted ? "rotate-180" : ""
        )}
        fill="currentColor"
      >
        <path
          d="M0,0 L120,10 L240,50 L360,20 L480,60 L600,40 L720,70 L840,50 L960,30 L1080,60 L1200,30 L1320,70 L1440,40 L1440,100 L0,100 Z"
        />
      </svg>
    </div>
  );
};

export default SectionDivider;
