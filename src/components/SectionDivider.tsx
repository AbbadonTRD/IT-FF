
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
  // Use the appropriate image based on the position (top or bottom)
  const imageSrc = position === 'top' 
    ? '/lovable-uploads/027a5ba4-fcec-457a-a3cb-0bcb6df00a2e.png' 
    : '/lovable-uploads/0d32a4b3-8ae1-4080-a6b3-1c932132c5a3.png';

  return (
    <div 
      className={cn(
        "w-full overflow-hidden",
        position === 'top' ? "-mt-1" : "-mb-1",
        className
      )}
      style={{ color: fillColor }}
    >
      <img
        src={imageSrc}
        alt={`Section divider ${position}`}
        className={cn(
          "w-full h-[50px] md:h-[100px] object-cover object-center",
          inverted ? "rotate-180" : ""
        )}
      />
    </div>
  );
};

export default SectionDivider;
