import { useEffect, useState, useRef } from "react";
import { Award, ThumbsUp, Users, Building2 } from "lucide-react";
import ParallaxContainer from "@/components/layout/ParallaxContainer";

const stats = [
  {
    icon: Award,
    value: 30,
    suffix: "+",
    label: "Awards & Credentials",
  },
  {
    icon: ThumbsUp,
    value: 20,
    suffix: "+",
    label: "Years of experience",
  },
  {
    icon: Users,
    value: 1500,
    suffix: "+",
    label: "Happy Customers",
  },
  {
    icon: Building2,
    value: 9,
    suffix: "+",
    label: "Successful Projects",
  },
];

function AnimatedCounter({ 
  targetValue, 
  duration = 2000,
  startAnimation 
}: { 
  targetValue: number; 
  duration?: number;
  startAnimation: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const animationStarted = useRef(false);

  useEffect(() => {
    // Only run animation once when startAnimation becomes true
    if (!startAnimation || animationStarted.current) return;
    
    animationStarted.current = true;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(targetValue);
      return;
    }

    // Small delay to ensure the 0 is visible first
    const startDelay = setTimeout(() => {
      let startTime: number | null = null;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Ease-out cubic for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(easeOut * targetValue);
        
        setDisplayValue(currentValue);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
      
      return () => cancelAnimationFrame(animationFrame);
    }, 100);

    return () => clearTimeout(startDelay);
  }, [targetValue, duration, startAnimation]);

  return <span>{displayValue.toLocaleString()}</span>;
}

function useIntersectionObserver() {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      }, 
      { threshold: 0.3 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
}

export default function StatsCounter() {
  const { ref, isInView } = useIntersectionObserver();

  return (
    <section className="py-16 md:py-20 bg-muted/50 overflow-hidden">
      <div 
        ref={ref}
        className="container-custom"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? "translateY(0)" : "translateY(20px)",
                transitionDelay: `${index * 100}ms`,
              }}
              className="flex flex-col items-center text-center transition-all duration-500"
            >
              {/* Circular outlined icon with parallax */}
              <ParallaxContainer offset={index % 2 === 0 ? 15 : -15} speed={0.5}>
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-foreground/20 flex items-center justify-center mb-4 md:mb-6 bg-background">
                    <stat.icon 
                    className="w-9 h-9 md:w-11 md:h-11 text-foreground/80" 
                    strokeWidth={1.5}
                    />
                </div>
              </ParallaxContainer>

              {/* Counter - starts at 0 and animates up */}
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-2">
                <AnimatedCounter 
                  targetValue={stat.value} 
                  startAnimation={isInView}
                  duration={2800}
                />
                <span className="text-primary">{stat.suffix}</span>
              </div>

              {/* Label */}
              <p className="text-sm md:text-base text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
