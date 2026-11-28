import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { BedDouble, Bath, Maximize } from "lucide-react";
import buildingImage from "@/assets/building-render.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Reveal } from "@/components/animations/Reveal";

const floorPlans = [
  {
    type: "3 BHK",
    area: "825 sq.ft.",
    bedrooms: 3,
    bathrooms: 2,
    price: "Starting ₹30 Lacs*",
  },
 
];

export default function FloorPlanSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 pattern-overlay opacity-30" />

      <div className="container-custom relative">
        <Reveal width="100%">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <img
                src="/gallery/architecture.jpg"
                alt="Wonder Mega City Building"
                className="relative rounded-lg shadow-xl w-full border-4 border-card"
              />
              <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-secondary to-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold shadow-lg">
                Few Flats Left!
              </div>
            </div>

            {/* Content */}
            <div>
              {/* Decorative element */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-0.5 bg-gradient-to-r from-primary to-transparent rounded-full" />
                <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                  Plans
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
                Floor Plans
              </h2>
              <p className="text-muted-foreground mb-8">
                Choose from a variety of thoughtfully designed floor plans that
                suit your family's needs and budget.
              </p>

              <div className="space-y-4 mb-8">
                {floorPlans.map((plan, index) => (
                  <div
                    key={plan.type}
                    className="card-elevated p-4 flex flex-wrap items-center justify-between gap-4 border border-border/50 hover:border-primary/30 transition-all duration-300"
                  >
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">
                        {plan.type}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Maximize className="w-4 h-4 text-primary" />
                        {plan.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <BedDouble className="w-4 h-4 text-primary" />
                        {plan.bedrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="w-4 h-4 text-primary" />
                        {plan.bathrooms}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="hero" size="lg" asChild>
                <Link to="/floor-plan">View Detailed Plans</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
