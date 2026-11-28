import {
  Phone,
  Facebook,
  Instagram,
  Youtube,
  Shield,
  CheckCircle,
  User,
  Mail,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaWhatsapp } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

import ParallaxContainer from "@/components/layout/ParallaxContainer";
import { motion } from "framer-motion";
import MagneticButton from "@/components/animations/MagneticButton";
import { StaggeredText } from "@/components/animations/StaggeredText";

const approvals = [
  { label: "UIT Approved", icon: Shield },
  { label: "RERA Registered", icon: CheckCircle },
];

export default function HeroSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleWhatsApp = () => {
    window.open("https://wa.me/919928054031", "_blank");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/saagarbuildestate@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...formData,
            _subject: "New Enquiry from Hero Section - Wonder Mega City",
            _template: "table",
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      toast.success("Enquiry submitted successfully! We'll contact you soon.");
      setFormData({ name: "", phone: "", message: "" }); // Reset form
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Something went wrong. Please call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* ================= MOBILE VIEW (STATIC) ================= */}
      <div className="block md:hidden relative h-full min-h-[90vh] flex items-center">
        {/* Static Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full overflow-hidden">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/construction.jpg"
              className="w-full h-full object-cover"
            >
              <source src="/hero_video.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/40 z-10" />
          <div className="absolute inset-0 pattern-overlay opacity-30 z-10" />
        </div>

        {/* Content (No Parallax Wrappers) */}
        <div className="relative container-custom px-4 py-20 z-20">
          {/* Approvals Badges */}
          <div className="flex flex-wrap gap-3 mb-6">
            {approvals.map((approval) => (
              <div
                key={approval.label}
                className="flex items-center gap-2 bg-secondary text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium"
              >
                <approval.icon className="w-4 h-4" />
                {approval.label}
              </div>
            ))}
          </div>

          <h1 className="text-3xl font-bold text-white/90 mb-4 leading-tight font-display">
            Wonder Mega City
          </h1>

          <p className="text-lg text-white/80 mb-2 font-medium">
            Your Dream Home in Alwar
          </p>

          <p className="text-base text-white/70 mb-8 max-w-lg">
            Affordable, approved, and family-friendly residential township in
            the heart of Rajasthan.
          </p>

          {/* Wrapper for buttons to keep them if needed, or maybe hide them since form is priority? 
              User didn't say remove buttons, but "shifting text to left" and adding form implies a structural change.
              On mobile, I'll keep the buttons for easy access as form might be below.
          */}
          <div className="flex flex-wrap gap-4 mb-8">
            <Button variant="cta" size="lg" asChild>
              <a href="tel:9928054031" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call Expert
              </a>
            </Button>
            <Button
              variant="whatsapp"
              size="lg"
              onClick={handleWhatsApp}
              className="flex items-center gap-2"
            >
              <FaWhatsapp className="w-5 h-5" />
              WhatsApp
            </Button>
          </div>

          {/* Enquiry Form Mobile */}
          <div className="bg-black/40 backdrop-blur-md rounded-xl p-6 border border-white/10 mt-8">
            <h3 className="text-xl font-bold text-white mb-4">Enquire Now</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Input
                name="phone"
                type="tel"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Textarea
                name="message"
                placeholder="Message"
                rows={2}
                value={formData.message}
                onChange={handleChange}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Submit"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* ================= DESKTOP VIEW (PARALLAX) ================= */}
      <div className="hidden md:flex relative min-h-[90vh] items-center">
        {/* Background Image with Parallax */}
        <div className="absolute inset-0 z-0">
          <ParallaxContainer offset={50} className="h-full w-full">
            <div className="relative w-full h-[120%] -top-[10%]">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                poster="/construction.jpg"
                className="w-full h-full object-cover"
              >
                <source src="/hero_video.mp4" type="video/mp4" />
              </video>
            </div>
          </ParallaxContainer>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30 z-10" />
          <div className="absolute inset-0 pattern-overlay opacity-20 z-10" />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-32 h-32 border-l-4 border-t-4 border-secondary/20 m-4 rounded-tl-3xl z-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 border-r-4 border-b-4 border-secondary/20 m-4 rounded-br-3xl z-20 pointer-events-none" />

        {/* Content */}
        <div className="relative container-custom px-4 py-32 z-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text */}
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                {/* Approvals Badges */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {approvals.map((approval, index) => (
                    <motion.div
                      key={approval.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                      className="flex items-center gap-2 bg-secondary/90 backdrop-blur-sm text-secondary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg"
                    >
                      <approval.icon className="w-4 h-4" />
                      {approval.label}
                    </motion.div>
                  ))}
                </div>

                {/* Headline - Smaller and slightly reduced opacity */}
                <ParallaxContainer offset={20} speed={0.5}>
                  <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-white/90 mb-6 leading-tight font-display drop-shadow-lg">
                    <StaggeredText text="Premium Flats in Alwar, Rajasthan" />
                  </h1>
                </ParallaxContainer>

                <ParallaxContainer offset={15} speed={0.4}>
                  <p className="text-xl md:text-2xl text-white/80 mb-4 font-medium drop-shadow-md">
                    <StaggeredText
                      text="Modern Living in One of the Most Promising Residential Projects"
                      delay={0.5}
                      staggerDelay={0.02}
                    />
                  </p>
                </ParallaxContainer>

                <ParallaxContainer offset={10} speed={0.3}>
                  <p className="text-lg text-white/70 mb-10 max-w-lg leading-relaxed">
                    Welcome to Wonder Mega City, a thoughtfully planned
                    residential project. Offering well-designed homes, modern
                    amenities, and a secure gated environment.
                  </p>
                </ParallaxContainer>

                {/* Social Links - Simplified */}
                <motion.div
                  className="flex items-center gap-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <span className="text-white/60 text-sm font-medium uppercase tracking-wider">
                    Connect:
                  </span>
                  <a
                    href="https://www.facebook.com/wondermegacityalwar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 text-white backdrop-blur-sm border border-white/10"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="https://instagram.com/wondermegacity/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 text-white backdrop-blur-sm border border-white/10"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a
                    href="https://www.youtube.com/@wonder-group"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 text-white backdrop-blur-sm border border-white/10"
                  >
                    <Youtube className="w-5 h-5" />
                  </a>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column: Enquiry Form with Reduced Opacity */}
            <div className="w-full max-w-md ml-auto">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                className="bg-black/20 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Enquire Now
                    </h3>
                    <p className="text-white/60 text-sm">
                      Get expert advice & exclusive offers
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative group">
                      <User className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-primary transition-colors" />
                      <Input
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="pl-10 h-12 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:bg-white/10 focus:border-primary/50 transition-all rounded-xl"
                      />
                    </div>

                    <div className="relative group">
                      <Phone className="absolute left-3 top-3.5 h-5 w-5 text-white/50 group-focus-within:text-primary transition-colors" />
                      <Input
                        name="phone"
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="pl-10 h-12 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:bg-white/10 focus:border-primary/50 transition-all rounded-xl"
                      />
                    </div>

                    <div className="relative group">
                      <Textarea
                        name="message"
                        placeholder="How can we help?"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:bg-white/10 focus:border-primary/50 transition-all rounded-xl resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all duration-300"
                    >
                      {isSubmitting ? "Sending..." : "Submit Enquiry"}
                    </Button>

                    <p className="text-center text-xs text-white/40 mt-4">
                      We respect your privacy. No spam.
                    </p>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
