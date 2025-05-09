
import React from 'react';
import { cn } from '@/lib/utils';

interface SectionDividerProps {
  position: 'top' | 'bottom';
  className?: string;
  invertColors?: boolean;
  flipDivider?: boolean; // New prop to handle reversed divider scenario
  fillClass?: string; // New prop to handle custom fill classes for different opacity levels
}

const SectionDivider = ({
  position,
  className,
  invertColors = false,
  flipDivider = false, // Default to false
  // Use consistent colors for light/dark modes via custom class that we'll define
  fillClass = "fill-divider-color", // Default to our custom color
}: SectionDividerProps) => {
  // Define paths for both divider types
  // Top divider curves downward (into the next section)
  const topPath = "M0,0 C150,90 350,0 500,50 C650,100 700,10 900,50 C1050,80 1150,20 1200,0 V120 H0 Z";
  // Bottom divider curves upward (into the previous section)
  const bottomPath = "M0,120 C150,30 350,120 500,70 C650,20 700,110 900,70 C1050,40 1150,100 1200,120 V0 H0 Z";
  
  // Determine which path to use based on position and whether to flip the divider
  // If flipDivider is true, we swap the paths to handle the TermsOfUse page case
  const usePath = position === 'top' 
    ? (flipDivider ? bottomPath : topPath) 
    : (flipDivider ? topPath : bottomPath);
  
  return (
    <div
      className={cn(
        "w-full overflow-hidden",
        position === 'top' ? "-mt-[2px]" : "-mb-[2px]",
        className
      )}
    >      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full h-[50px] md:h-[70px] block"
        style={{ transform: invertColors ? 'rotate(180deg)' : 'none' }}
      >
        <path
          d={usePath}
          className={fillClass}
        />
      </svg>
    </div>
  );
};

export default SectionDivider;
