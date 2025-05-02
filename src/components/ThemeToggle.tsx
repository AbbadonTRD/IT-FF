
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
      {theme === 'dark' ? (
        <Sun className="h-[1.2rem] w-[1.2rem] text-yellow-500 rotate-0 scale-100 transition-all duration-500" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem] text-blue-500 rotate-0 scale-100 transition-all duration-500" />
      )}
    </Button>
  );
};

export default ThemeToggle;
