
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { AnimatePresence } from "framer-motion";
import { AnimatedPage } from "./components/ui/animated-element";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import Team from "./pages/Team";
import Booking from "./pages/Booking";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import SectionDivider from "./components/SectionDivider";

const queryClient = new QueryClient();

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <AnimatedPage key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatedPage>
    </AnimatePresence>
  );
}

const seamlessFooterRoutes = ["/booking", "/blog"];

function isSeamlessFooterPath(pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  return seamlessFooterRoutes.some((route) => {
    return normalizedPath === route || normalizedPath.startsWith(`${route}/`);
  });
}

function MainContent() {
  const { pathname } = useLocation();
  const useSeamlessFooter = isSeamlessFooterPath(pathname);

  return (
    <main className={useSeamlessFooter ? "bg-[hsl(var(--section-divider))]" : "min-h-screen"}>
      <AnimatedRoutes />
    </main>
  );
}

function FooterDivider() {
  const { pathname } = useLocation();
  const useSeamlessFooter = isSeamlessFooterPath(pathname);

  if (useSeamlessFooter) {
    return null;
  }

  return (
    <SectionDivider position="top" className="bg-background" />
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <div className="fixed top-0 left-0 right-0 z-[60] bg-amber-500 text-black text-center py-2 px-4 text-sm font-medium">
            Archived -- This project is no longer active and the site is kept as a portfolio piece.
          </div>
          <Navbar />
          <MainContent />
          <FooterDivider />
          <Footer />
          <CookieConsent />
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
