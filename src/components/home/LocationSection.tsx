import { MapPin, Building2, TrainFront, School, Mountain, Cat } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const advantages = [
  {
    icon: Building2,
    title: "Employment Hubs",
    description: "Close to industrial and Hotel Industry",
  },
  {
    icon: School,
    title: "Education Hub",
    description: "Close proximity to reputed medical colleges and top coaching institutes",
  },
  {
    icon: MapPin,
    title: "Connectivity",
    description: "Seamless connectivity through a strong road and railway network",
  },
  {
    icon: Cat,
    title: "Tourism",
    description: "Close to renowned tourist destinations like Sariska Tiger Reserve and historic forts of Alwar",
  },
  {
    icon: TrainFront,
    title: "Rapid Rail(Predicted)",
    description: "Proposed rapid rail corridor and upcoming bus terminal nearby",
  },
  
];

export default function LocationSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  return (
    <section className="section-padding bg-background relative overflow-hidden">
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
                Location
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-display leading-tight">
              Prime Location Advantage in{" "}
              <span className="text-primary">Alwar, NCR Zone</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              Location plays a vital role in real estate value, and Wonder Mega
              City enjoys a well-connected address in Alwar. a part of the National
               Capital Region (NCR). The project offers seamless access to key destinations, combining 
               NCR connectivity with the peaceful lifestyle of Alwar, 
               making it one of the most sought-after housing projects in Alwar NCR.
            </p>
            <p className="text-muted-foreground font-medium mb-8">
              This strategic location makes Wonder Mega City ideal for both
              end-users and investors looking for property in Alwar, Rajasthan.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {advantages.map((item, index) => (
              <div
                key={item.title}
                className="bg-muted/50 p-6 rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300 group"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center mb-4 text-primary shadow-sm group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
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
