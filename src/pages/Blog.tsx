
import React, { useEffect, useState } from "react";
import { categories } from "@/components/blog/blogData";
import BlogHero from "@/components/blog/BlogHero";
import BlogPostsList from "@/components/blog/BlogPostsList";
import NewsletterSection from "@/components/blog/NewsletterSection";
import { useQuery } from "@tanstack/react-query";
import { getAllBlogPosts, getAllTags } from "@/services/ghostService";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import SectionDivider from "@/components/SectionDivider";

const Blog = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Alle");
  
  const { data: blogPosts, isLoading, error } = useQuery({
    queryKey: ['blogPosts'],
    queryFn: getAllBlogPosts,
    retry: 3
  });

  // Handle error with useEffect instead of onError callback
  useEffect(() => {
    if (error) {
      console.error('Blog posts query error:', error);
      toast.error("Fehler beim Laden der Blog-Beiträge");
    }
  }, [error]);

  const { data: tags, error: tagsError } = useQuery({
    queryKey: ['blogTags'],
    queryFn: getAllTags,
    retry: 3
  });
  
  // Handle tags error
  useEffect(() => {
    if (tagsError) {
      console.error('Blog tags query error:', tagsError);
    }
  }, [tagsError]);
  
  // Extract unique categories from Ghost tags
  const ghostCategories = React.useMemo(() => {
    const allCategories = ["Alle"];
    if (tags && tags.length > 0) {
      tags.forEach(tag => {
        if (tag.name && !allCategories.includes(tag.name)) {
          allCategories.push(tag.name);
        }
      });
    }
    return allCategories.length > 1 ? allCategories : categories; // Fallback to static categories if no tags
  }, [tags]);

  // Log when blogPosts changes
  useEffect(() => {
    console.log('Blog posts data:', blogPosts ? `${blogPosts.length} posts` : 'No posts');
  }, [blogPosts]);
  
  const filteredPosts = React.useMemo(() => {
    if (!blogPosts) return [];
    
    return blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author.toLowerCase().includes(searchTerm.toLowerCase());
        
      const matchesCategory = activeCategory === "Alle" || post.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [blogPosts, searchTerm, activeCategory]);

  return (
    <div className="pt-20">
      {/* Hero Section with Search and Filters */}
      <BlogHero 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categories={ghostCategories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}      />
      
      {/* Section Divider */}
      <SectionDivider position="bottom" fillClass="fill-divider-color dark:fill-divider-color-dark" />
      
      {/* Loading State or Blog Posts List */}
      {isLoading ? (
        <div className="py-16 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="glassmorphism overflow-hidden">
                  <Skeleton className="h-52 w-full" />
                  <div className="p-6">
                    <Skeleton className="h-7 w-3/4 mb-4" />
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-4 w-2/3 mb-4" />
                    <div className="flex items-center space-x-4">
                      <Skeleton className="h-3 w-20" />
                      <Skeleton className="h-3 w-20" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div>
          {error ? (
            <div className="py-16 px-6 md:px-12 text-center">
              <div className="max-w-7xl mx-auto">
                <h3 className="text-xl text-foreground mb-2">Fehler beim Laden der Beiträge</h3>
                <p className="text-muted-foreground mb-4">Bitte versuchen Sie es später erneut</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="bg-psyco-green-DEFAULT text-white px-4 py-2 rounded-md"
                >
                  Seite neu laden
                </button>
              </div>
            </div>
          ) : (
            /* Blog Posts List */
            <BlogPostsList posts={filteredPosts} />
          )}
        </div>      )}
      
      {/* Section Divider before Newsletter */}
      <SectionDivider position="top" fillClass="fill-divider-color dark:fill-divider-color-dark" />
        {/* Newsletter Section */}
      <NewsletterSection />
      
      {/* Section Divider at bottom of page */}
      <SectionDivider position="bottom" fillClass="fill-divider-color dark:fill-divider-color-dark" />
    </div>
  );
};

export default Blog;
