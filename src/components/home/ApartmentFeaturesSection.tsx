import { Maximize2, ChefHat, Hammer, LayoutDashboard } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { TiltCard } from "@/components/animations/TiltCard";
import { motion } from "framer-motion";

const features = [
  {
    icon: Maximize2,
    description: "Spacious living and dining areas",
  },
  {
    icon: ChefHat,
    title: "Modern Kitchens",
    description: "Well-planned kitchens and bedrooms",
  },
  {
    icon: Hammer,
    title: "Quality Fittings",
    description: "Quality fittings and finishes",
  },
  {
    icon: LayoutDashboard,
    title: "Efficient Layouts",
    description: "Efficient floor plans for everyday comfort",
  },
];

export default function ApartmentFeaturesSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 skew-x-12 transform origin-top-right" />

      <div
        ref={sectionRef}
        className={`container-custom relative scroll-fade-up ${
          isVisible ? "visible" : ""
        }`}
      >
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary rounded-full" />
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Features
            </span>
            <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary rounded-full" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-display">
            Thoughtfully Designed Apartments in Alwar, Rajasthan
          </h2>
          <p className="text-muted-foreground text-lg mb-4">
            The apartments at Wonder Mega City are built to maximize space,
            ventilation, and natural light. With smart layouts and contemporary
            design, these apartments in Alwar, Rajasthan are ideal for modern
            urban living.
          </p>
          <p className="text-muted-foreground font-medium">
            Choose from a range of 2 BHK and 3 BHK flats in Alwar that suit your
            lifestyle and budget.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <TiltCard key={feature.title} className="h-full">
              <div
                className="bg-card p-6 rounded-xl shadow-lg border border-border/50 hover:border-primary/50 transition-colors duration-300 h-full flex flex-col items-center text-center group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
