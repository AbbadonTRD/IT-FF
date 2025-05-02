
import React from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  setActiveCategory: React.Dispatch<React.SetStateAction<string>>;
}

const CategoryFilter = ({ categories, activeCategory, setActiveCategory }: CategoryFilterProps) => {
  return (
    <div className="w-full md:w-1/2 overflow-x-auto pb-2 no-scrollbar">
      <ToggleGroup 
        type="single" 
        value={activeCategory} 
        onValueChange={(value) => value && setActiveCategory(value)}
        className="justify-start md:justify-end"
      >
        {categories.map(category => (
          <ToggleGroupItem
            key={category}
            value={category}
            variant="outline"
            className={`whitespace-nowrap ${
              activeCategory === category
                ? "bg-blue-600 text-white border-blue-600"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            {category}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
};

export default CategoryFilter;
