import { TrendingUp, Banknote, ShieldCheck, UserCheck } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const benefits = [
  {
    icon: Banknote,
    title: "Affordable Pricing",
    description: "Affordable pricing with premium features",
  },
  {
    icon: TrendingUp,
    title: "High Potential",
    description: "High rental and resale potential",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    description: "Trusted development and quality construction",
  },
  {
    icon: UserCheck,
    title: "Prime On-Road Location",
    description: "Strategically located on the main road in a 100% developed area, ensuring convenience, connectivity, and immediate livability",
  },
];

export default function InvestmentSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-muted/30 relative overflow-hidden">
      <div
        ref={sectionRef}
        className={`container-custom relative scroll-fade-up ${
          isVisible ? "visible" : ""
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-0.5 bg-gradient-to-r from-primary to-transparent rounded-full" />
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Investment
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-display leading-tight">
              A Smart Real Estate Investment in{" "}
              <span className="text-primary">Alwar, Rajasthan</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              With growing infrastructure and demand, Alwar is emerging as a
              strong real estate destination in Rajasthan. Investing in Wonder
              Mega City Alwar means securing a property with excellent
              appreciation potential and long-term returns.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((item, index) => (
              <div
                key={item.title}
                className="bg-background p-6 rounded-xl border border-border/50 shadow-sm hover:shadow-md transition-all duration-300"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
