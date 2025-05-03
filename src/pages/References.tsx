import React, { useEffect, useState } from "react";
import TestimonialCard from "@/components/TestimonialCard";
import { Star, Award, Building, Users, CheckCircle, MoveRight, Upload, PlusCircle, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import SectionDivider from "@/components/SectionDivider";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { getAllTestimonials } from "@/services/referencesService";
import { Testimonial } from "@/types/contentful";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const References = () => {
  const { toast } = useToast();
  const [customPartners, setCustomPartners] = useState<{name: string, logo: string}[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  // Form schema for logo upload
  const uploadSchema = z.object({
    name: z.string().min(1, "Company name is required"),
    logo: z.instanceof(File).optional(),
  });
  
  const form = useForm<z.infer<typeof uploadSchema>>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      name: "",
    },
  });
  
  // Handle file selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Handle form submission
  const onSubmit = (data: z.infer<typeof uploadSchema>) => {
    if (!previewUrl) {
      toast({
        title: "Error",
        description: "Please select a logo image",
        variant: "destructive",
      });
      return;
    }
    
    // Add the new partner with custom logo
    setCustomPartners([...customPartners, {
      name: data.name,
      logo: previewUrl
    }]);
    
    // Reset form and preview
    form.reset();
    setSelectedFile(null);
    setPreviewUrl(null);
    
    toast({
      title: "Success",
      description: "Your logo has been added",
    });
  };
  
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Fetch testimonials data
  const { 
    data: testimonials = [], 
    isLoading: isLoadingTestimonials,
    error: testimonialsError
  } = useQuery({
    queryKey: ['testimonials'],
    queryFn: getAllTestimonials,
  });

  useEffect(() => {
    if (testimonialsError) {
      toast({
        title: "Fehler beim Laden der Testimonials",
        description: "Bitte versuchen Sie es später erneut.",
        variant: "destructive",
      });
    }
  }, [testimonialsError, toast]);

  // Fallback testimonials data if loading fails
  const fallbackTestimonials = [
    {
      id: "fallback1",
      name: "Sarah Müller",
      position: "IT-Managerin",
      company: "Müller GmbH",
      testimonial: "Das LocalSupport (Frauenfeld) Team hat unsere IT-Probleme schnell und effizient gelöst. Die Servicequalität war ausgezeichnet und die Kommunikation immer professionell. Wir können ihre Dienstleistungen nur empfehlen.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/women/32.jpg"
    },
    {
      id: "fallback2",
      name: "Markus Weber",
      position: "Geschäftsführer",
      company: "Weber & Partner",
      testimonial: "Wir arbeiten seit Jahren mit LocalSupport (Frauenfeld) zusammen und sind immer wieder begeistert von ihrer Kompetenz und Zuverlässigkeit. Egal ob Hardware-Probleme oder Netzwerkoptimierung, das Team findet stets die richtige Lösung.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/men/57.jpg"
    },
    {
      name: "Emma Schmidt",
      position: "Büroleiterin",
      company: "Schmidt Consulting",
      testimonial: "Nachdem unser alter IT-Dienstleister uns im Stich gelassen hatte, kam LocalSupport (Frauenfeld) zur Rettung. Sie haben nicht nur die akuten Probleme behoben, sondern auch langfristige Lösungen implementiert, die unsere IT-Infrastruktur deutlich verbessert haben.",
      rating: 4,
      imageSrc: "https://randomuser.me/api/portraits/women/45.jpg"
    },
    {
      name: "Jan Becker",
      position: "Inhaber",
      company: "Becker Elektronik",
      testimonial: "Die Umstellung auf ein neues Netzwerksystem war dank LocalSupport (Frauenfeld) völlig problemlos. Die Beratung war kompetent und die Umsetzung erfolgte schnell und ohne Unterbrechung unseres Tagesgeschäfts.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/men/23.jpg"
    },
    {
      name: "Lisa Chen",
      position: "Marketing Direktorin",
      company: "Chen Solutions GmbH",
      testimonial: "Unser jährliches Firmenevent benötigte eine besondere technische Unterstützung, und LocalSupport (Frauenfeld) hat unsere Erwartungen übertroffen. Die Präsentationstechnik funktionierte einwandfrei und das Team stand für Fragen jederzeit zur Verfügung.",
      rating: 5,
      imageSrc: "https://randomuser.me/api/portraits/women/69.jpg"
    },
    {
      name: "David Hoffmann",
      position: "IT-Koordinator",
      company: "Hoffmann Logistik",
      testimonial: "Die regelmäßige Wartung unserer IT-Systeme durch LocalSupport (Frauenfeld) hat die Anzahl der Ausfälle drastisch reduziert. Der Support ist schnell erreichbar und kompetent - genau das, was wir brauchen.",
      rating: 4,
      imageSrc: "https://randomuser.me/api/portraits/men/72.jpg"
    }
  ];
  
  // Use fallback data if needed
  const displayTestimonials = testimonials.length > 0 ? testimonials : fallbackTestimonials;
  
  // Technology partners with OpenAI instead of IONOS and no descriptions
  const technologyPartners = [
    {
      name: "Microsoft",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1024px-Microsoft_logo.svg.png"
    },
    {
      name: "Cisco",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Cisco_logo_blue_2016.svg/1200px-Cisco_logo_blue_2016.svg.png"
    },
    {
      name: "Docker",
      logo: "https://www.docker.com/wp-content/uploads/2022/03/vertical-logo-monochromatic.png"
    },
    {
      name: "Google",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png"
    },
    {
      name: "Hostinger",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Hostinger_logo.svg/2560px-Hostinger_logo.svg.png"
    },
    {
      name: "OpenAI",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/OpenAI_Logo.svg/1024px-OpenAI_Logo.svg.png"
    }
  ];
  
  // Combined partners (predefined + custom)
  const allPartners = [...technologyPartners, ...customPartners];
  
  // Client logos
  const clientLogos = [
    {
      name: "Müller GmbH",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Müller"
    },
    {
      name: "Weber & Partner",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Weber"
    },
    {
      name: "Schmidt Consulting",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Schmidt"
    },
    {
      name: "Becker Elektronik",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Becker"
    },
    {
      name: "Chen Solutions GmbH",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Chen"
    },
    {
      name: "Hoffmann Logistik",
      logo: "https://via.placeholder.com/150x80/1E1E1E/10B981?text=Hoffmann"
    }
  ];
  
  // Stats
  const stats = [
    {
      icon: <CheckCircle size={32} />,
      value: "50+",
      label: "Abgeschlossene Projekte"
    },
    {
      icon: <Users size={32} />,
      value: "98%",
      label: "Kundenzufriedenheit"
    },
    {
      icon: <Building size={32} />,
      value: "50+",
      label: "Kunden"
    },
    {
      icon: <Award size={32} />,
      value: "4",
      label: "Jahre Erfahrung"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-secondary/50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-fade-in">Unsere Referenzen</h1>
            <p className="text-xl text-muted-foreground mb-8 animate-fade-in animation-delay-100">
              Entdecken Sie, was unsere Kunden über unsere IT-Dienstleistungen sagen. Wir sind stolz darauf, mit Privatpersonen und Unternehmen verschiedener Grössen und Branchen zusammenzuarbeiten.
            </p>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glassmorphism p-6 text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4 flex justify-center">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider before Technology Partners */}
      <SectionDivider position="top" />
      
      {/* Technology Partners Section - Updated to show only logos and names */}
      <section className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Technology Partners</h2>
            <div className="flex justify-center mt-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <PlusCircle size={16} />
                    Add Your Logo
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Custom Partner Logo</DialogTitle>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter company name" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      
                      <FormItem>
                        <FormLabel>Company Logo</FormLabel>
                        <FormControl>
                          <div className="flex flex-col items-center gap-4">
                            <div 
                              className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 w-full flex flex-col items-center justify-center cursor-pointer hover:border-primary"
                              onClick={() => document.getElementById('logo-upload')?.click()}
                            >
                              <Input 
                                id="logo-upload"
                                type="file" 
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileChange}
                              />
                              <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                              <p className="text-sm text-muted-foreground">
                                Click to upload or drag and drop
                              </p>
                              <p className="text-xs text-muted-foreground">
                                SVG, PNG, JPG or GIF (max. 2MB)
                              </p>
                            </div>
                            
                            {previewUrl && (
                              <div className="relative w-full max-w-xs">
                                <img 
                                  src={previewUrl} 
                                  alt="Preview" 
                                  className="w-full h-auto max-h-32 object-contain rounded-lg"
                                />
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="icon"
                                  className="absolute -top-2 -right-2 h-8 w-8 rounded-full"
                                  onClick={() => {
                                    setSelectedFile(null);
                                    setPreviewUrl(null);
                                  }}
                                >
                                  <Trash2 size={14} />
                                </Button>
                              </div>
                            )}
                          </div>
                        </FormControl>
                      </FormItem>
                      
                      <Button type="submit" disabled={!previewUrl}>
                        Add Partner
                      </Button>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {allPartners.map((partner, index) => (
              <div 
                key={index} 
                className="glassmorphism p-6 flex flex-col items-center text-center animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-20 flex items-center justify-center mb-4 bg-white/80 dark:bg-black/20 rounded-lg p-4 w-full">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="h-full max-h-16 w-auto object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold text-foreground">{partner.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider after Technology Partners */}
      <SectionDivider position="bottom" />
      
      {/* Testimonials Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Kundenbewertungen</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Überzeugen Sie sich selbst von der Qualität unserer Arbeit
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isLoadingTestimonials ? (
              // Show skeletons while loading
              Array(6).fill(0).map((_, index) => (
                <div key={`skeleton-${index}`} className="glassmorphism p-6 relative">
                  <div className="flex flex-col sm:flex-row gap-4 mb-4 items-start sm:items-center">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <div>
                      <Skeleton className="h-5 w-32 mb-1" />
                      <Skeleton className="h-4 w-48 mb-1" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                  </div>
                  <Skeleton className="h-24 w-full" />
                </div>
              ))
            ) : (
              displayTestimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={testimonial.id}
                  {...testimonial}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                />
              ))
            )}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider before Clients Section */}
      <SectionDivider position="top" />
      
      {/* Clients Section */}
      <section className="py-16 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">Unsere Kunden</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wir sind stolz auf das Vertrauen dieser Unternehmen
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {clientLogos.map((client, index) => (
              <div
                key={index}
                className="glassmorphism p-4 flex items-center justify-center h-24 animate-fade-in card-hover"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <img src={client.logo} alt={client.name} className="max-h-12 max-w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Add Section Divider before CTA Section */}
      <SectionDivider position="bottom" />
      
      {/* CTA Section */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="glassmorphism p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Bereit für professionelle IT-Unterstützung?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Werden Sie Teil unserer zufriedenen Kundschaft. Lassen Sie uns besprechen, wie wir Ihre IT-Anforderungen optimal erfüllen können.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 btn-glow"
            >
              Beratungstermin vereinbaren
              <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default References;
