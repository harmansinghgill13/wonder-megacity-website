import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "next-themes";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingContactButtons from "@/components/layout/FloatingContactButtons";
import BookingFormPopup from "@/components/BookingFormPopup";
import Index from "./pages/Index";
import ThankYou from "./pages/ThankYou";
import Contact from "./pages/Contact";
import Offers from "./pages/Offers";
import Projects from "./pages/Projects";
import BrandStory from "./pages/about/BrandStory";
import Management from "./pages/about/Management";
import Gallery from "./pages/about/Gallery";
import Testimonials from "./pages/about/Testimonials";
import FloorPlan from "./pages/services/FloorPlan";
import Amenities from "./pages/services/Amenities";
import NotFound from "./pages/NotFound";
import ProjectDetail from "./pages/ProjectDetails";
import WonderKutumb from "./pages/projects/WonderKutumb";
import BookNow from "./pages/BookNow";
import TermsAndConditions from "./pages/TermsAndConditions";

import Clubhouse from "./pages/Clubhouse";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";
import PrivacyPolicy from "./pages/PrivacyPolicy";

import {
  VideoPreloaderProvider,
  useVideoPreloader,
} from "@/context/VideoPreloaderContext";
import Preloader from "@/components/ui/Preloader";

const queryClient = new QueryClient();

const AppContent = () => {
  const { isLoading } = useVideoPreloader();

  return (
    <>
      <Preloader />
      <BookingFormPopup />
      <div
        className={`transition-opacity duration-700 ${isLoading ? "opacity-0 h-0 overflow-hidden" : "opacity-100"}`}
      >
        <BrowserRouter>
          <ScrollToTop />
          <FloatingContactButtons />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/our-projects" element={<Projects />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            <Route path="/projects/wonder-kutumb" element={<WonderKutumb />} />
            <Route path="/brand-story" element={<BrandStory />} />
            <Route path="/management" element={<Management />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/floor-plan" element={<FloorPlan />} />
            <Route path="/amenities" element={<Amenities />} />
            <Route path="/clubhouse" element={<Clubhouse />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogDetail />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/book-now" element={<BookNow />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
};

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <VideoPreloaderProvider>
            <AppContent />
          </VideoPreloaderProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  </ThemeProvider>
);

export default App;
