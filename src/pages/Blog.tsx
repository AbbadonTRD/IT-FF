
import React, { useEffect, useState } from "react";
import { blogPosts, categories } from "@/components/blog/blogData";
import BlogHero from "@/components/blog/BlogHero";
import BlogPostsList from "@/components/blog/BlogPostsList";
import NewsletterSection from "@/components/blog/NewsletterSection";

const Blog = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("Alle");
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesCategory = activeCategory === "Alle" || post.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-20">
      {/* Hero Section with Search and Filters */}
      <BlogHero 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      
      {/* Blog Posts List */}
      <BlogPostsList posts={filteredPosts} />
      
      {/* Newsletter Section */}
      <NewsletterSection />
    </div>
  );
};

export default Blog;
