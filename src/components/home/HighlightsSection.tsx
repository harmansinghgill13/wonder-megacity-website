import { useRef } from "react";
import { IndianRupee, MapPin, Shield, Home, Users, Leaf } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useMotionValueEvent,
} from "framer-motion";
import ParallaxContainer from "@/components/layout/ParallaxContainer";
import { StaggeredText } from "@/components/animations/StaggeredText";
import { SpotlightCard } from "@/components/animations/SpotlightCard";

const highlights = [
  {
    icon: Home,
    title: "Premium Flats",
    description: "Premium 3 BHK & Studio flats in Alwar",
  },
  {
    icon: Shield,
    title: "Gated Community",
    description: "Secure gated community with 24/7 security",
  },
  {
    icon: MapPin,
    title: "Modern Infrastructure",
    description: "Modern infrastructure and quality construction",
  },
  {
    icon: Users,
    title: "Family-Friendly",
    description: "Family-friendly environment with open spaces",
  },
  {
    icon: Leaf,
    title: "Excellent Connectivity",
    description: "Excellent connectivity to major areas of Alwar",
  },
];

export default function HighlightsSection() {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Smoother, less "jerky" spring physics
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 20,
  });

  // Increased scroll range to ensure the last item is fully visible
  const x = useTransform(smoothProgress, [0, 1], ["0%", "-85%"]);

  // Velocity based skew
  const scrollVelocity = useVelocity(smoothProgress);
  const skew = useTransform(scrollVelocity, [-1, 1], [-2, 2]);

  return (
    <section ref={targetRef} className="bg-background relative">
      {/* ================= MOBILE VIEW (STATIC GRID) ================= */}
      <div className="block md:hidden section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary rounded-full" />
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Why Us
              </span>
              <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary rounded-full" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4 font-display">
              Why Choose Wonder Mega City?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Wonder Mega City stands out among new residential projects in
              Alwar for its strategic location, superior planning, and
              lifestyle-focused design.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {highlights.map((highlight) => {
              return (
                <SpotlightCard
                  key={highlight.title}
                  className="text-center group transition-all duration-300 border border-border/50 hover:border-primary/30"
                >
                  <div className="p-6 relative z-10">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary group-hover:to-primary transition-all duration-300">
                      <highlight.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {highlight.description}
                    </p>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= DESKTOP VIEW (STICKY HORIZONTAL SCROLL) ================= */}
      <div className="hidden md:block relative h-[300vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 z-0">
            <ParallaxContainer offset={30} className="w-full h-full">
              <div className="absolute inset-0 pattern-overlay opacity-30 scale-110" />
            </ParallaxContainer>
            <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10 pointer-events-none" />
          </div>

          {/* Content */}
          <div className="relative z-20 w-full pl-20">
            <div className="mb-12 max-w-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary rounded-full" />
                <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                  Why Us
                </span>
                <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary rounded-full" />
              </div>
              <h2 className="text-5xl font-bold text-foreground mb-4 font-display leading-tight">
                <StaggeredText text="Why Choose Wonder Mega City in Alwar?" />
              </h2>
              <p className="text-muted-foreground text-lg">
                Wonder Mega City stands out among new residential projects in
                Alwar for its strategic location, superior planning, and
                lifestyle-focused design.
              </p>
            </div>

            <motion.div style={{ x }} className="flex gap-8">
              {highlights.map((highlight, index) => {
                return (
                  <motion.div
                    key={highlight.title}
                    style={{ skewX: skew }}
                    whileHover={{ scale: 1.05, skewX: 0 }}
                    className="relative flex-shrink-0"
                  >
                    <SpotlightCard
                      className={`
                                    w-[400px] h-[400px] 
                                    rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm
                                    shadow-lg transition-colors duration-300
                                    hover:border-primary/50 hover:bg-card
                                    cursor-default
                                `}
                    >
                      <div className="relative w-full h-full p-8 flex flex-col justify-center items-center text-center">
                        <span className="absolute top-4 right-6 text-9xl font-bold text-foreground/5 z-0 select-none">
                          {index + 1}
                        </span>

                        <div className="relative z-10 w-full flex flex-col items-center">
                          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center border border-primary/20 group-hover:border-primary transition-colors">
                            <highlight.icon className="w-10 h-10 text-primary" />
                          </div>

                          <h3 className="text-2xl font-bold text-foreground mb-4">
                            {highlight.title}
                          </h3>

                          <p className="text-muted-foreground text-base leading-relaxed">
                            {highlight.description}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
