import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import { Home, MapPin, School, Building2, Factory } from "lucide-react";
import { useState } from "react";
import Footer from "@/components/layout/Footer";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";

const highlights = [
  {
    icon: Home,
    text: "New Launch – 1 & 2 BHK Apartments",
  },
  {
    icon: MapPin,
    text: "Just 200 mtr from Jaipur–Delhi Highway",
  },
  {
    icon: School,
    text: "Adjacent to Raath International School",
  },
  {
    icon: Building2,
    text: "2.5 km from Japanese Zone",
  },
  {
    icon: Factory,
    text: "2.5 km from RIICO Industrial Area",
  },
];

export default function WonderKutumb() {
  const [activeImage, setActiveImage] = useState<{
    src: string;
    label?: string;
  } | null>(null);

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
            _subject: "New Enquiry from Wonder Kutumb Page",
            _template: "table",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      toast.success("Enquiry submitted successfully! We'll contact you soon.");
      navigate("/thank-you");
      setFormData({ name: "", phone: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      toast.error("Something went wrong. Please call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Wonder Kutumb | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Wonder Kutumb Alwar offers thoughtfully designed 1 & 2 BHK homes with modern amenities. Explore layouts, pricing and availability."
        />
      </Helmet>
      <main className="bg-[#0b0f14] text-white overflow-x-hidden">
        <Navbar />
        {/* ================= HERO ================= */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden">
          <img
            src="/projects/wonderkutumb1.jpg"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
            alt="Wonder Kutumb, Alwar"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/6 via-black/5 to-[#0b0f14]" />

          <div className="relative container-custom px-6 py-24">
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-6 animate-fade-up">
              Wonder Kutumb, <br /> Alwar
            </h1>

            <div className="grid sm:grid-cols-2 gap-6 max-w-xl text-sm border border-white/10 rounded-xl p-6 backdrop-blur bg-white/5">
              <Spec label="Type" value="1 & 2 BHK" />
              <Spec label="1 BHK Size" value="350 Sq. ft." />
              <Spec label="2 BHK Size" value="550 Sq. ft." />
              <Spec label="Location" value="  Alwar, Rajasthan" />
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button size="lg" variant="cta" asChild>
                <a
                  href="https://wonderkutumb.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Project Website
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="container-custom px-6 py-20">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-primary/10 text-primary text-sm">
            About Wonder Kutumb
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            We Believe In Providing High Standards
          </h2>

          <p className="text-white/70 leading-relaxed max-w-4xl">
            Wonder Group has grown to become one of the leading real estate
            companies featuring premium apartments and commercial buildings.
            Wonder Kutumb is designed for community living, ample sunlight,
            excellent ventilation, and family-first planning.
            <br />
            <br />
            With amenities like clubhouse, yoga lawn, landscaped podium gardens,
            outdoor games, and banquet halls, Wonder Kutumb redefines affordable
            quality living in Alwar.
          </p>
        </section>

        {/* ================= HIGHLIGHTS ================= */}
        <section className="bg-white text-black">
          <div className="container-custom px-6 py-20">
            <h2 className="text-3xl font-bold mb-10">Highlights</h2>

            <div className="grid md:grid-cols-2 gap-6">
              {highlights.map((item) => (
                <div
                  key={item.text}
                  className="flex items-start gap-4 p-5 rounded-lg bg-muted/50 hover:bg-muted transition"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= GALLERY ================= */}
        <section className="container-custom px-6 py-20">
          <h2 className="text-3xl font-bold mb-10">Project Gallery</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                src: "/projects/wonderkutumb1.jpg",
                label: "Project Exterior View",
              },
              {
                src: "/projects/wonderkutumb2.jpg",
                label: "Project Architecture",
              },
              {
                src: "/projects/wonderkutumb_fp1.jpg",
                label: "1 BHK Unit Plan – 350 sq ft",
              },
              {
                src: "/projects/wonderkutumb_fp2.jpg",
                label: "2 BHK Unit Plan – 550 sq ft",
              },
            ].map((img) => (
              <button
                key={img.src}
                onClick={() => setActiveImage(img)}
                className="group relative overflow-hidden rounded-xl border border-white/10 focus:outline-none"
              >
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/65 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-center px-4">
                  <p className="text-sm md:text-base font-semibold text-white mb-1">
                    {img.label}
                  </p>
                  <span className="text-xs uppercase tracking-wider text-white/70">
                    Click to Enlarge
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* ================= BOOKING + MAP ================= */}
        <section className="bg-[#0e131a]">
          <div className="container-custom px-6 py-20 grid lg:grid-cols-2 gap-12">
            {/* Booking */}
            <div className="p-8 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-2xl font-bold mb-4">Book Your Home Online</h3>
              <p className="text-white/70 mb-6">
                Fill in your details and our team will contact you shortly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-12 rounded-md bg-black/40 border border-white/10 px-4"
                  placeholder="Your Name"
                />
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full h-12 rounded-md bg-black/40 border border-white/10 px-4"
                  placeholder="Phone Number"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 bg-primary rounded-md font-semibold disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-white/10">
              <iframe
                title="Alwar Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3524.74329155163!2d76.3472027!3d27.940514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396d53595857fd19%3A0x1ef2b4ce1c85d9dd!2sWonder%20Kutumb!5e0!3m2!1sen!2sin!4v1766136012992!5m2!1sen!2sin"
                className="w-full h-full min-h-[350px]"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* ================= IMAGE LIGHTBOX ================= */}
        {activeImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6 animate-fade-in"
            onClick={() => setActiveImage(null)}
          >
            <div
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage.src}
                alt={activeImage.label}
                className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl animate-zoom-in"
              />

              {activeImage.label && (
                <div className="mt-4 text-center text-white/80 text-sm">
                  {activeImage.label}
                </div>
              )}

              <button
                onClick={() => setActiveImage(null)}
                className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white text-black font-bold flex items-center justify-center hover:scale-110 transition"
              >
                ✕
              </button>
            </div>
          </div>
        )}
        <Footer />
      </main>
    </>
  );
}

/* ================= Spec Component ================= */
function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-white/10 pb-2">
      <span className="text-white/60">{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
