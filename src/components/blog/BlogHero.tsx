
import React from "react";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";

interface BlogHeroProps {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  categories: string[];
  activeCategory: string;
  setActiveCategory: React.Dispatch<React.SetStateAction<string>>;
}

const BlogHero = ({ 
  searchTerm, 
  setSearchTerm, 
  categories, 
  activeCategory, 
  setActiveCategory 
}: BlogHeroProps) => {
  return (
    <section className="bg-[hsl(var(--section-divider))] py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Blog & Einblicke</h1>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
            Branchenwissen, technische Tipps und IT-Lösungen von unserem Expertenteam
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 items-center animate-fade-in animation-delay-200">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <CategoryFilter 
            categories={categories} 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
          />
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
