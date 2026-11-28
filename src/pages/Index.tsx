import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import StatsCounter from "@/components/home/StatsCounter";
import HighlightsSection from "@/components/home/HighlightsSection";
import LocationSection from "@/components/home/LocationSection";
import InvestmentSection from "@/components/home/InvestmentSection";
import ProjectsShowcase from "@/components/home/ProjectsShowcase";
import AwardsTicker from "@/components/home/AwardsTicker";
import ApartmentFeaturesSection from "@/components/home/ApartmentFeaturesSection";
import AmenitiesSection from "@/components/home/AmenitiesSection";
import FloorPlanSection from "@/components/home/FloorPlanSection";
import VideoShowcase from "@/components/home/VideoShowcase";
import GallerySection from "@/components/home/GallerySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactSection from "@/components/home/ContactSection";
import FeaturedBlogs from "@/components/home/FeaturedBlogs";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>
          Wonder Mega City - Premium Flats in Alwar for Sale | RERA Approved
          Residential Project
        </title>
        <meta
          name="description"
          content="Looking for flats in Alwar? Wonder Mega City offers premium 1, 2, 3 BHK & Studio apartments in a secure gated community. UIT & RERA approved residential project with modern amenities. Book your site visit today!"
        />
        <meta
          name="keywords"
          content="Flats in Alwar, Flats in Alwar for sale, Residential project in Alwar, Residential projects in Alwar, Wonder Mega City, Wonder Mega City Alwar, Property in Alwar Rajasthan, Apartments in Alwar, 1 BHK flats in Alwar, 2 BHK flats in Alwar, 3 BHK flats in Alwar, Studio Apartments in Alwar, Housing project in Alwar, New residential project in Alwar, Gated community in Alwar, Modern amenities, Secure gated environment, Family-friendly living, Premium residential project, Alwar Rajasthan, Housing projects in Alwar Rajasthan, Property in Alwar, Residential zone in Alwar, Real estate in Alwar, Real estate investment in Alwar, Buy flats in Alwar, Affordable flats in Alwar, Property investment in Rajasthan, High-growth real estate market, Book your flat in Alwar, Contact Wonder Mega City Alwar, Schedule a site visit, Own your dream home in Alwar, Premium living, Modern living in Rajasthan, Trusted residential development, Quality construction, Long-term property value"
        />
        <link rel="canonical" href="https://wondermegacity.com" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <StatsCounter />
          <HighlightsSection />
          <VideoShowcase />
          <LocationSection />
          <InvestmentSection />
          <ProjectsShowcase />
          <AwardsTicker />
          <AmenitiesSection />
          <ApartmentFeaturesSection />
          <FloorPlanSection />
          <GallerySection />
          <TestimonialsSection />
          <FeaturedBlogs />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
