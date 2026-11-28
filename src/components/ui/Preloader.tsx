import { useVideoPreloader } from "@/context/VideoPreloaderContext";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";

export default function Preloader() {
  const { isLoading, progress } = useVideoPreloader();

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center p-4"
        >
          <div className="w-full max-w-md text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold font-display text-primary mb-2">
                Wonder Mega City
              </h1>
              <p className="text-muted-foreground text-lg">
                Crafting your experience...
              </p>
            </motion.div>

            <div className="space-y-2">
              <Progress value={progress} className="h-2 w-full" />
              <div className="flex justify-between text-xs text-muted-foreground font-medium uppercase tracking-wider">
                <span>Loading Assets</span>
                <span>{progress}%</span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground/60 animate-pulse">
              (Please wait while we load high-quality video tours)
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
