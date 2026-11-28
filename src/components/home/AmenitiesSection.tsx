import { Link } from "react-router-dom";
import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Droplets,
  Zap,
  Trees,
  Car,
  Shield,
  Building,
  TrainFront,
  CircleDot,
  Users,
  Wifi,
  Building2,
  Swords,
  Bed,
  Phone,
  ArrowUpDown,
  Camera,
  Dumbbell,
  Baby,
  BookOpen,
  DoorOpen,
  UtensilsCrossed,
  Cake,
  FireExtinguisherIcon,
  Music2,
  Armchair,
  X,
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Helmet } from "react-helmet-async";
import { TiltCard } from "@/components/animations/TiltCard";
import { AnimatePresence, motion, circOut } from "framer-motion";

const amenities = [
  {
    icon: Building,
    label: "Club House",
    image: "/amenities/clubhouse.jpeg",
  },
  {
    icon: Droplets,
    label: "24/7 Water Supply",
    image: "/amenities/water.jpg",
  },
  {
    icon: Zap,
    label: "Power Backup (Common Area)",
    image: "/amenities/powerbackup.jpg",
  },
 
 
  {
    icon: Car,
    label: "Covered/Open Parking",
    image: "/amenities/parking.jpg",
  },
  {
    icon: Shield,
    label: "24/7 Security",
    image: "/amenities/guards.jpg",
  },
  {
    icon: CircleDot,
    label: "Indoor Games(Soccer)",
    image: "/amenities/games.jpg",
  },
   {
    icon: Cake,
    label: "Banquet Hall",
    image: "/amenities/banquethall.jpg",
  },
   {
    icon: UtensilsCrossed,
    label: "Kitchen",
    image: "/amenities/cloudkitchen.jpg",
  },
   {
    icon: DoorOpen,
    label: "Guest Room",
    image: "/amenities/guestroom.jpg",
  },
  {
    icon: Users,
    label: "Senior Citizen Club",
    image: "/amenities/60.jpeg",
  },
  {
    icon: BookOpen,
    label: "E-Library",
    image: "/amenities/elibrary.png",
  },
  {
    icon: Baby,
    label: "Kids Play Area",
    image: "/amenities/kidszone.jpeg",
  },
   {
    icon: Dumbbell,
    label: "Covered GYM",
    image: "/amenities/gym.jpg",
  },
   {
    icon: Camera,
    label: "CCTV Equipped",
    image: "/amenities/CCTV.jpg",
  },
   {
    icon: ArrowUpDown,
    label: "Lift Facility",
    image: "/amenities/lift.jpg",
  },
   {
    icon: Phone,
    label: "Intercome Security",
    image: "/amenities/inte.jpg",
  },
   {
    icon: Car,
    label: "E-Rickshaw Facility",
    image: "/amenities/rick.webp",
  },
   {
    icon: Wifi,
    label: "24x7 Wifi(Clubhouse Area)",
    image: "/amenities/club.jpg",
  },
   {
    icon: Building2,
    label: "Sales Office",
    image: "/amenities/office.jpg",
  },
   {
    icon: Bed,
    label: "Driver Dormitory",
    image: "/amenities/driver.jpg",
  },
  {
    icon: Swords,
    label: "TableTennis & Snooker",
    image: "/amenities/tabletennis.jpg",
  },
  {
    icon: CircleDot,
    label: "Chess Game",
    image: "/amenities/chess.jpg",
  },
  {
    icon: CircleDot,
    label: "Carrom Board Game",
    image: "/amenities/carrom.jpg",
  },
 
  {
    icon: Zap,
    label: "E-Changing Station",
    image: "/amenities/ev.jpg",
  },
  {
    icon: FireExtinguisherIcon,
    label: "Fire Fighting System",
    image: "/amenities/fire.jpg",
  },
  {
    icon: Shield,
    label: "Gated Security",
    image: "/amenities/gated.jpg",
  },
  {
    icon: Droplets,
    label: "R.O Water Facility",
    image: "/amenities/rowater.jpg",
  },
  
  {
    icon: Music2,
    label: "Music System Equipped Clubhouse",
    image: "/amenities/clubhouse.jpeg",
  },
  {
    icon: Armchair,
    label: "Waiting Area",
    image: "/amenities/club.jpg",
  },
  {
    icon: Armchair,
    label: "Common Facilites",
    image: "/amenities/washrooms.jpg",
  },
  {
    icon: Armchair,
    label: "Maintainance Office",
    image: "/amenities/washrooms.jpg",
  },
  {
    icon: Armchair,
    label: "Earthquake Resistance",
    image: "/amenities/washrooms.jpg",
  },
  {
    icon: Armchair,
    label: "No Smoking Zone",
    image: "/amenities/washrooms.jpg",
  },
  {
    icon: Armchair,
    label: "Cloud Kitchen",
    image: "/amenities/cloudkitchen.jpg",
  },
  {
    icon: Armchair,
    label: "R.O Water(Clubhouse)",
    image: "/amenities/rowater.jpg",
  },
  {
    icon: Armchair,
    label: "Garbage Collection",
    image: "/amenities/garden.jpg",
  },
  {
    icon: Armchair,
    label: "Sewage Treatement",
    image: "/amenities/sew.webp",
  },
  {
    icon: Armchair,
    label: "Rainwater Harvesting",
    image: "/amenities/rwharvest.webp",
  },
  {
    icon: CircleDot,
    label: "Open GYM (Phase-2)",
    image: "/amenities/ogym.jpg",
  },
  {
    icon: CircleDot,
    label: "Basketball (Phase-2)",
    image: "/amenities/basket.jpg",
  },
  {
    icon: CircleDot,
    label: "Open Kids Play Area (Phase-2)",
    image: "/amenities/okids.avif",
  },
  {
    icon: CircleDot,
    label: "Cricket Net (Phase-2)",
    image: "/amenities/circket.jpg",
  },
  {
    icon: CircleDot,
    label: "Badminton Court (Phase-2)",
    image: "/amenities/badminton.webp",
  },
  {
    icon: CircleDot,
    label: "Green Area/Park (Phase-2)",
    image: "/amenities/gp.jpg",
  },
  {
    icon: CircleDot,
    label: "Party Lawn (Phase-2)",
    image: "/amenities/plawn.jpg",
  },
  {
    icon: CircleDot,
    label: "Jogging Track (Phase-2)",
    image: "/amenities/jogg.jpg",
  },
];

export default function AmenitiesSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();

  const [selectedAmenity, setSelectedAmenity] = useState<typeof amenities[0] | null>(null);

  const handleClose = useCallback(() => setSelectedAmenity(null), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    if (selectedAmenity) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [selectedAmenity, handleClose]);

  return (
    <section className="section-padding bg-gradient-to-b from-muted to-background relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

      <div className="container-custom">
        <div
          ref={headerRef}
          className={`text-center mb-12 scroll-fade-up ${
            headerVisible ? "visible" : ""
          }`}
        >
          {/* Decorative element */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary rounded-full" />
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Amenities
            </span>
            <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary rounded-full" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
            Lifestyle Amenities for Elevated Living
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the comfort of living in a gated community in Alwar
            equipped with essential and lifestyle amenities that enhance
            everyday life.
          </p>
        </div>

        <div
          ref={gridRef}
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-8 scroll-fade-up ${
            gridVisible ? "visible" : ""
          }`}
        >
          {amenities.map((amenity, index) =>
            amenity.label === "Club House" ? (
              <TiltCard key={amenity.label} className="h-[200px]">
                <Link
                  to="/clubhouse"
                  className="card-elevated p-4 md:p-6 text-center group border border-border/50 hover:border-secondary/50 transition-all duration-300 relative overflow-hidden h-full flex flex-col items-center justify-center rounded-xl"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={amenity.image}
                      alt={amenity.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300" />
                  </div>

                  <div className="absolute top-2 right-2 z-10">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                  </div>

                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary transition-all duration-300 ring-1 ring-white/30">
                      <amenity.icon className="w-6 h-6 text-white transition-colors" />
                    </div>
                    <p className="text-sm font-bold text-white mb-2 tracking-wide drop-shadow-md">
                      {amenity.label}
                    </p>
                    <span className="inline-block text-[10px] font-bold text-white bg-primary/90 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm transform group-hover:scale-105 transition-transform">
                      More Details
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ) : (
              <TiltCard key={amenity.label} className="h-[200px]">
                <button
                  onClick={() => setSelectedAmenity(amenity)}
                  className="card-elevated p-4 md:p-6 text-center group border border-border/50 hover:border-secondary/50 transition-all duration-300 relative overflow-hidden h-full flex flex-col items-center justify-center rounded-xl w-full cursor-pointer"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={amenity.image}
                      alt={amenity.label}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300" />
                  </div>

                  <div className="relative z-10">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary transition-all duration-300 ring-1 ring-white/30">
                      <amenity.icon className="w-6 h-6 text-white transition-colors" />
                    </div>
                    <p className="text-sm font-bold text-white tracking-wide drop-shadow-md">
                      {amenity.label}
                    </p>
                  </div>
                </button>
              </TiltCard>
            ),
          )}
        </div>

        <div className="text-center">
          <Button variant="hero" size="lg" asChild>
            <Link to="/amenities">View All Amenities</Link>
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {selectedAmenity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 200 }}
              className="relative max-w-3xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedAmenity.image}
                alt={selectedAmenity.label}
                className="w-full h-full object-contain max-h-[85vh]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-8">
                <p className="text-white text-lg font-bold text-center">
                  {selectedAmenity.label}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
