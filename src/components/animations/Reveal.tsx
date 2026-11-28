import { useEffect, useRef } from "react";
import { motion, useInView, useAnimation, MotionProps, Variants } from "framer-motion";

interface RevealProps extends MotionProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

export const Reveal = ({
  children,
  width = "fit-content",
  delay = 0.25,
  duration = 0.5,
  direction = "up",
  className = "",
  ...props
}: RevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  const getVariants = (): Variants => {
    const distance = 75;
    let initial = {};

    switch (direction) {
      case "up":
        initial = { opacity: 0, y: distance };
        break;
      case "down":
        initial = { opacity: 0, y: -distance };
        break;
      case "left":
        initial = { opacity: 0, x: distance };
        break;
      case "right":
        initial = { opacity: 0, x: -distance };
        break;
    }

    return {
      hidden: initial,
      visible: { 
        opacity: 1, 
        x: 0, 
        y: 0,
        transition: { duration, delay, ease: "easeOut" as const }
      },
    };
  };

  return (
    <div ref={ref} style={{ position: "relative", width, overflow: "hidden" }} className={className}>
      <motion.div
        variants={getVariants()}
        initial="hidden"
        animate={mainControls}
        {...props}
      >
        {children}
      </motion.div>
    </div>
  );
};
