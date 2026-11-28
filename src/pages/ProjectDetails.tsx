import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Home,
  Shield,
  Leaf,
  ParkingCircle,
  Dumbbell,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import WonderKutumb from "./projects/WonderKutumb";

const amenities = [
  { icon: Home, label: "Spacious Apartments" },
  { icon: ParkingCircle, label: "Covered Parking" },
  { icon: Dumbbell, label: "Gym & Fitness Zone" },
  { icon: Leaf, label: "Landscaped Gardens" },
  { icon: Shield, label: "24×7 Security" },
];

export default function ProjectDetail() {
  const { projectId } = useParams();
  if (projectId === "wonder-kutumb") {
    return <WonderKutumb />;
  }

  return (
    <div className="bg-[#0B0E14] text-white overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center">
        <motion.img
          src="/projects/wonder-mega-city.jpg"
          alt="Project"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/70 to-transparent" />

        <motion.div
          className="relative container-custom z-10"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="inline-block mb-4 text-sm tracking-widest uppercase text-secondary">
            Flagship Project
          </span>

          <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">
            Wonder Mega City
          </h1>

          <div className="flex items-center gap-2 text-white/70 mb-6">
            <MapPin className="w-4 h-4" />
            Alwar, Rajasthan
          </div>

          <p className="max-w-2xl text-white/70 mb-8 text-lg">
            A next-generation residential township designed for modern families,
            blending affordability, luxury, and long-term value.
          </p>

          <Button size="lg" variant="cta" className="group">
            Schedule Site Visit
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </section>

      {/* AMENITIES */}
      <section className="section-padding">
        <motion.div
          className="container-custom"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12 },
            },
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 font-display">
            Lifestyle Amenities
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {amenities.map((item) => (
              <motion.div
                key={item.label}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition"
              >
                <item.icon className="w-8 h-8 mx-auto mb-4 text-secondary" />
                <p className="text-sm">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* FLOOR PLAN */}
      <section className="section-padding bg-white/5">
        <motion.div
          className="container-custom grid lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <h2 className="text-3xl font-bold font-display mb-4">
              Thoughtfully Designed Floor Plans
            </h2>
            <p className="text-white/70 mb-6">
              Choose from intelligently planned 2BHK, 3BHK, and Studio
              apartments that maximize space, light, and comfort.
            </p>

            <ul className="space-y-3 text-white/80">
              {[
                "Optimized carpet area",
                "Balconies with views",
                "Vaastu-friendly layouts",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-secondary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <motion.img
            src="/floorplans/sample-floorplan.jpg"
            alt="Floor Plan"
            className="rounded-xl shadow-2xl border border-white/10"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.4 }}
          />
        </motion.div>
      </section>

      {/* TRUST / RERA */}
      <section className="section-padding">
        <motion.div
          className="container-custom text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Shield className="w-10 h-10 mx-auto text-secondary mb-4" />
          <h3 className="text-2xl font-bold mb-2">RERA Registered Project</h3>
          <p className="text-white/70 mb-4">RERA No: RAJ/P/2022/2037</p>

          <a
            href="/RERA_Document.pdf"
            target="_blank"
            className="inline-block text-secondary underline underline-offset-4"
          >
            Verify RERA Certificate
          </a>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 bg-gradient-to-r from-primary to-secondary text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Limited Homes. Unlimited Value.
          </h2>

          <Button size="xl" className="bg-black text-white hover:bg-black/90">
            Book Your Home Now
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
