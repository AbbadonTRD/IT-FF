
import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className={cn("rounded-full transition-all duration-500", className)}
      aria-label="Theme wechseln"
    >
      <Sun className={cn(
        "h-[1.2rem] w-[1.2rem] text-yellow-500 absolute transition-all duration-500",
        theme === 'dark' 
          ? "opacity-100 rotate-0 scale-100" 
          : "opacity-0 rotate-90 scale-0"
      )} />
      <Moon className={cn(
        "h-[1.2rem] w-[1.2rem] text-blue-500 absolute transition-all duration-500",
        theme === 'light' 
          ? "opacity-100 rotate-0 scale-100" 
          : "opacity-0 rotate-90 scale-0"
      )} />
    </Button>
  );
};

export default ThemeToggle;
