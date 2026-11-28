import { useRef, ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface ParallaxProps {
  children: ReactNode;
  offset?: number;
  direction?: "vertical" | "horizontal";
  className?: string;
  speed?: number; // Optional speed multiplier for more control
}

const ParallaxContainer = ({
  children,
  offset = 50,
  direction = "vertical",
  className = "",
  speed = 1,
}: ParallaxProps) => {
  const ref = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 0 };
  const smoothProgress = useSpring(scrollYProgress, springConfig);

  // Calculate final offset based on speed
  const finalOffset = offset * speed;

  const y = useTransform(smoothProgress, [0, 1], [-finalOffset, finalOffset]);
  const x = useTransform(smoothProgress, [0, 1], [-finalOffset, finalOffset]);

  const style = direction === "vertical" ? { y } : { x };

  return (
    <div ref={ref} className={`relative ${className}`}>
        <motion.div style={style}>
            {children}
        </motion.div>
    </div>
  );
};

export default ParallaxContainer;
