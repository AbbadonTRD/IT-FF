
import React, { useEffect } from "react";
import HeroSection from "@/components/HeroSection";
import ServiceCard from "@/components/ServiceCard";
import { Link } from "react-router-dom";
import { Monitor, Shield, Cpu, Laptop, MoveRight, CalendarDays } from "lucide-react";

const Index = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredServices = [
    {
      title: "IT Support",
      description: "Comprehensive IT support services for businesses and individuals. Hardware, software, and network troubleshooting.",
      icon: <Monitor size={24} />,
      imageSrc: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80",
      link: "/services#it-support"
    },
    {
      title: "Network Solutions",
      description: "Setup, maintenance, and troubleshooting of home and business networks. Wi-Fi optimization and security.",
      icon: <Shield size={24} />,
      imageSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80",
      link: "/services#networking"
    },
    {
      title: "Custom PC Building",
      description: "Custom-built computers tailored to your specific needs, whether for gaming, productivity, or specialized workflows.",
      icon: <Cpu size={24} />,
      imageSrc: "https://images.unsplash.com/photo-1587202372616-b43abea06c2a?auto=format&fit=crop&q=80",
      link: "/services#pc-building"
    }
  ];

  return (
    <div>
      <HeroSection />
      
      {/* Services Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Our Services</h2>
              <p className="text-muted-foreground max-w-2xl">
                Professional IT support services from experienced technicians for all your technology needs
              </p>
            </div>
            <Link 
              to="/services"
              className="mt-4 sm:mt-0 flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-500 transition-colors"
            >
              View all services
              <MoveRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Service Types Section */}
      <section className="py-20 px-6 md:px-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-2">We Support All Your Tech Needs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From small fixes to complete IT infrastructure solutions
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { name: "Hardware", icon: <Cpu size={32} /> },
              { name: "Software", icon: <Laptop size={32} /> },
              { name: "Networks", icon: <Shield size={32} /> },
              { name: "Consulting", icon: <CalendarDays size={32} /> }
            ].map((service, index) => (
              <div 
                key={index}
                className="glassmorphism flex flex-col items-center justify-center py-8 px-4 text-center card-hover animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-blue-600 dark:text-blue-400 mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-medium text-foreground">{service.name}</h3>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link
              to="/booking"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 btn-glow"
            >
              Book a Consultation
              <MoveRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Need Expert IT Help?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Let our team of experienced IT professionals solve your technology problems quickly and efficiently. Contact us today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/booking"
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center btn-glow"
              >
                Contact Us Now
                <MoveRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/services"
                className="bg-transparent border border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-500/10 font-medium py-3 px-8 rounded-lg transition-all duration-300 flex items-center justify-center"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
