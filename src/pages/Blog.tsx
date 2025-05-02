
import React, { useEffect, useState } from "react";
import BlogPost from "@/components/BlogPost";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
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
      title: "Aktuelle Sicherheitsbedrohungen für Unternehmen",
      excerpt: "Ein Überblick über die neuesten Cyberbedrohungen für Unternehmen und was Sie tun können, um die sensiblen Daten Ihres Unternehmens zu schützen.",
      date: "8. April 2023",
      readTime: "6 Min. Lesezeit",
      author: "Sicherheitsexperte",
      category: "Sicherheit",
      imageSrc: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80",
      featured: true
    },
    {
      id: "2",
      title: "Cloud-Lösungen für kleine Unternehmen",
      excerpt: "Wie kleine Unternehmen Cloud-Technologie nutzen können, um Kosten zu senken, die Zusammenarbeit zu verbessern und den Betrieb effizient zu skalieren.",
      date: "22. Februar 2023",
      readTime: "7 Min. Lesezeit",
      author: "Cloud-Spezialist",
      category: "Cloud",
      imageSrc: "https://images.unsplash.com/photo-1544890225-2f3faec4cd60?auto=format&fit=crop&q=80"
    },
    {
      id: "3",
      title: "Die richtigen Komponenten für Ihren PC auswählen",
      excerpt: "Ein umfassender Leitfaden zur Auswahl von Komponenten, die für Ihre spezifischen Computeranforderungen gut zusammenarbeiten.",
      date: "10. März 2023",
      readTime: "6 Min. Lesezeit",
      author: "Hardware-Spezialist",
      category: "Hardware",
      imageSrc: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80"
    },
    {
      id: "4",
      title: "Einrichtung eines sicheren Heimnetzwerks",
      excerpt: "Wesentliche Schritte zur Erstellung einer sicheren und effizienten Heimnetzwerkeinrichtung, die die Geräte und Daten Ihrer Familie schützt.",
      date: "5. April 2023",
      readTime: "8 Min. Lesezeit",
      author: "Netzwerktechniker",
      category: "Netzwerk",
      imageSrc: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80"
    },
    {
      id: "5",
      title: "Essentielle Business-Software in 2023",
      excerpt: "Die unverzichtbaren Software-Tools, die jedes moderne Unternehmen benötigt, um in der heutigen digitalen Landschaft effizient zu arbeiten.",
      date: "18. Mai 2023",
      readTime: "4 Min. Lesezeit",
      author: "Software-Berater",
      category: "Software",
      imageSrc: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80"
    },
    {
      id: "6",
      title: "Der komplette Leitfaden für IT-Support für Remote-Teams",
      excerpt: "Wie Sie effektiven IT-Support für Remote-Mitarbeiter bereitstellen und die Produktivität in verteilten Arbeitsumgebungen aufrechterhalten können.",
      date: "30. Juni 2023",
      readTime: "9 Min. Lesezeit",
      author: "IT-Manager",
      category: "Support",
      imageSrc: "https://images.unsplash.com/photo-1573497491765-dccce02b29df?auto=format&fit=crop&q=80"
    }
  ];
  
  const categories = [
    "Alle",
    "Sicherheit",
    "Cloud",
    "Hardware",
    "Netzwerk",
    "Software",
    "Support"
  ];
  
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
      {/* Hero Section */}
      <section className="bg-secondary/50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Blog & Einblicke</h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Branchenwissen, technische Tipps und IT-Lösungen von unserem Expertenteam
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-4 items-center animate-fade-in animation-delay-200">
            <div className="relative w-full md:w-1/2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
              <Input
                type="text"
                placeholder="Artikel durchsuchen..."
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
              <h3 className="text-xl text-foreground mb-2">Keine Beiträge gefunden</h3>
              <p className="text-muted-foreground">Versuchen Sie, Ihre Such- oder Kategoriefilter anzupassen</p>
            </div>
          )}
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Bleiben Sie auf dem neuesten Stand mit Tech-Einblicken</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Abonnieren Sie unseren Newsletter, um die neuesten Artikel, Tipps und Branchennachrichten direkt in Ihrem Posteingang zu erhalten.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <Input
                type="email"
                placeholder="Ihre E-Mail-Adresse"
                className="flex-grow"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                Abonnieren
              </button>
            </div>
            
            <p className="text-muted-foreground text-sm mt-4">
              Wir respektieren Ihre Privatsphäre. Jederzeit abbestellbar.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
