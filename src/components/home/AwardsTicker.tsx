import { useRef, useEffect, useState } from "react";
import { Award, Star, Trophy, Medal, BadgeCheck, Crown } from "lucide-react";

const awards = [
  {
    icon: Trophy,
    title: "ASSOCHAM",
    year: "2014",
    organization: "The Associated Chambers of Commerce and Industry of India",
  },
  {
    icon: Award,
    title: "Best Commercial Project in Alwar",
    year: "2022",
    organization: null,
  },
  {
    icon: Star,
    title: "Business Legends Award",
    year: "2023",
    organization: "CNBC-TV18",
  },
  {
    icon: Trophy,
    title: "ASSOCHAM",
    year: "2014",
    organization: "The Associated Chambers of Commerce and Industry of India",
  },
  {
    icon: BadgeCheck,
    title: "RERA Compliance Leader",
    year: "2022",
    organization: "Government of Rajasthan",
  },
  {
    icon: Award,
    title: "Best Commercial Project in Alwar",
    year: "2022",
    organization: null,
  },
];

export default function AwardsTicker() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Duplicate awards for seamless loop
  const duplicatedAwards = [...awards, ...awards];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 relative overflow-hidden">
      {/* Decorative border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Paisley pattern overlay */}
      <div className="absolute inset-0 rajasthani-paisley opacity-20" />

      <div className="container-custom mb-8">
        <div
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(20px)",
          }}
          className="text-center transition-all duration-500"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-gold rounded-full" />
            <Trophy className="w-6 h-6 text-gold" />
            <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-gold rounded-full" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground font-display">
            Awards & Recognition
          </h2>
        </div>
      </div>

      {/* Ticker container */}
      <div
        ref={containerRef}
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Scrolling content */}
        <div
          style={{
            animationPlayState: isPaused ? "paused" : "running",
          }}
          className="flex gap-6 py-4 animate-scroll-left"
        >
          {duplicatedAwards.map((award, index) => (
            <AwardCard key={`${award.title}-${index}`} award={award} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AwardCard({ award }: { award: typeof awards[0] }) {
  return (
    <div className="flex-shrink-0 w-72 md:w-80 p-5 card-elevated border border-gold/20 hover:border-gold/50 transition-all duration-300 group cursor-pointer">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-gold/20 to-secondary/20 flex items-center justify-center group-hover:from-gold group-hover:to-secondary transition-all duration-300">
          <award.icon className="w-6 h-6 text-gold group-hover:text-primary-foreground transition-colors" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground text-sm md:text-base line-clamp-2 mb-1">
            {award.title}
          </h3>
          <p className="text-xs text-muted-foreground">
            {award.organization}
          </p>
          <span className="inline-block mt-2 px-2 py-0.5 bg-gold/10 text-gold text-xs font-medium rounded-full">
            {award.year}
          </span>
        </div>
      </div>
    </div>
  );
}
