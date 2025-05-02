
import React, { useEffect, useState } from "react";
import BlogPost from "@/components/BlogPost";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const Blog = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const [searchTerm, setSearchTerm] = useState("");
  
  const blogPosts = [
    {
      id: "recent-security-threats",
      title: "Recent Security Threats Every Business Should Be Aware Of",
      excerpt: "An overview of the latest cybersecurity threats targeting businesses and what you can do to protect your company's sensitive data.",
      date: "April 8, 2023",
      readTime: "6 min read",
      author: "Security Expert",
      category: "Security",
      imageSrc: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80",
      featured: true
    },
    {
      id: "2",
      title: "Cloud Solutions for Small Businesses",
      excerpt: "How small businesses can leverage cloud technology to reduce costs, improve collaboration, and scale operations efficiently.",
      date: "February 22, 2023",
      readTime: "7 min read",
      author: "Cloud Specialist",
      category: "Cloud",
      imageSrc: "https://images.unsplash.com/photo-1544890225-2f3faec4cd60?auto=format&fit=crop&q=80"
    },
    {
      id: "3",
      title: "Choosing the Right Components for Your Custom PC",
      excerpt: "A comprehensive guide to selecting components that work well together for your specific computing needs.",
      date: "March 10, 2023",
      readTime: "6 min read",
      author: "Hardware Specialist",
      category: "Hardware",
      imageSrc: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80"
    },
    {
      id: "4",
      title: "Setting Up a Secure Home Network",
      excerpt: "Essential steps to create a secure and efficient home network setup that protects your family's devices and data.",
      date: "April 5, 2023",
      readTime: "8 min read",
      author: "Network Engineer",
      category: "Networking",
      imageSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80"
    },
    {
      id: "5",
      title: "Business Software Essentials in 2023",
      excerpt: "The must-have software tools that every modern business needs to operate efficiently in today's digital landscape.",
      date: "May 18, 2023",
      readTime: "4 min read",
      author: "Software Consultant",
      category: "Software",
      imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80"
    },
    {
      id: "6",
      title: "The Complete Guide to IT Support for Remote Teams",
      excerpt: "How to provide effective IT support for remote employees and maintain productivity in distributed work environments.",
      date: "June 30, 2023",
      readTime: "9 min read",
      author: "IT Manager",
      category: "Support",
      imageSrc: "https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&q=80"
    }
  ];
  
  const categories = [
    "All",
    "Security",
    "Cloud",
    "Hardware",
    "Networking",
    "Software",
    "Support"
  ];
  
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-secondary/50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Blog & Insights</h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Industry knowledge, technical tips, and IT solutions from our expert team
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 items-center animate-fade-in animation-delay-200">
            <div className="relative w-full md:w-1/2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full"
              />
            </div>
            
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
          </div>
        </div>
      </section>
      
      {/* Blog Posts */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <BlogPost
                  key={post.id}
                  {...post}
                  className={`animate-fade-in ${post.featured ? "md:col-span-2" : ""}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl text-foreground mb-2">No posts found</h3>
              <p className="text-muted-foreground">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Stay Updated with Tech Insights</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Subscribe to our newsletter to receive the latest articles, tips, and industry news directly in your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder="Your email address"
                className="flex-grow"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
            
            <p className="text-muted-foreground text-sm mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
