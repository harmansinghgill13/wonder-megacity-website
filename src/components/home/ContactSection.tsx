import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Reveal } from "@/components/animations/Reveal";
import { TextReveal } from "@/components/animations/TextReveal";
import MagneticButton from "@/components/animations/MagneticButton";
import { motion } from "framer-motion";

export default function ContactSection() {
  const navigate = useNavigate();
  const { ref: sectionRef, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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
            _subject: "New Enquiry from Wonder Mega City Website",
            _template: "table",
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      toast.success("Enquiry submitted successfully! We'll contact you soon.");
      navigate("/thank-you");
      setFormData({ name: "", phone: "", email: "", message: "" }); // Reset form
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Something went wrong. Please call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 via-background to-secondary/10 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

      <div className="container-custom relative">
        <Reveal width="100%">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              {/* Decorative element */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-0.5 bg-gradient-to-r from-primary to-transparent rounded-full" />
                <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                  Contact
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
                <TextReveal text="Book Your Flat in Alwar Today" />
              </h2>
              <p className="text-muted-foreground mb-8">
                If you are searching for flats for sale in Alwar that combine
                modern living with future growth, Wonder Mega City is the right
                choice. Explore floor plans, amenities, and pricing with our
                expert team.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary group-hover:to-primary transition-all duration-300">
                    <Phone className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Call Us</h3>
                    <a
                      href="tel:9928054031"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      +91 99280 54031
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary group-hover:to-primary transition-all duration-300">
                    <Mail className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email Us</h3>
                    <a
                      href="mailto:saagarbuildestate@gmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      saagarbuildestate@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0 group-hover:from-primary group-hover:to-primary transition-all duration-300">
                    <MapPin className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Visit Us</h3>
                    <p className="text-muted-foreground">
                      200 Ft Rd, near Wonder Residency, Ranjeet Nagar, Daudpur,
                      Alwar, Rajasthan 301001
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card-elevated p-6 md:p-8 border border-border/50">
              <h3 className="text-xl font-semibold text-foreground mb-6">
                Send Us an Enquiry
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Input
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="h-12 border-border/50 focus:border-primary transition-all duration-300"
                  />
                </motion.div>
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="h-12 border-border/50 focus:border-primary transition-all duration-300"
                  />
                </motion.div>
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12 border-border/50 focus:border-primary transition-all duration-300"
                  />
                </motion.div>
                <motion.div
                  whileFocus={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Textarea
                    name="message"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="border-border/50 focus:border-primary transition-all duration-300"
                  />
                </motion.div>
                <MagneticButton className="w-full">
                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    className="w-full cta-glow"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                  </Button>
                </MagneticButton>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
      {/* ================= MAP SECTION ================= */}
      <section className="section-padding bg-muted/30">
        <div className="container-custom px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Find Us on the Map
            </h2>
            <p className="text-muted-foreground">
              Easily locate Wonder Mega City and plan your visit
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border/50 shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.525888865035!2d76.6454467!3d27.577220999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3972976e57f728dd%3A0x13246eb14ec1fb7e!2sWonder%20Mega%20City!5e0!3m2!1sen!2sin!4v1766137042209!5m2!1sen!2sin"
              className="w-full h-[360px] md:h-[420px] grayscale-[20%] hover:grayscale-0 transition"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Open in Maps */}
            <a
              href="https://maps.google.com/?q=Wonder+Mega+City+Alwar"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold shadow hover:scale-105 transition"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </section>
  );
}
