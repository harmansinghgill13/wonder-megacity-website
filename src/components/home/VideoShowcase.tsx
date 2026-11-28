import { useState, useRef, useEffect } from "react";
import { ChevronRight, Play, Pause } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const videos = [
  {
    src: "/overview.mp4",
    title: "Flat Overview",
    description: "Experience the grandeur of Wonder Mega City",
    id: "overview",
  },
  {
    src: "/bedroom.mp4",
    title: "Master Bedroom",
    description: "Spacious and elegant bedroom designs",
    id: "bedroom",
  },
  {
    src: "/kitchen.mp4",
    title: "Modern Kitchen",
    description: "State-of-the-art kitchen facilities",
    id: "kitchen",
  },
];

export default function VideoShowcase() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userInteracted, setUserInteracted] = useState(false);

  const nextVideoIndex = (currentIndex + 1) % videos.length;
  const nextVideo = videos[nextVideoIndex];

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (isTransitioning) return;
    setIsTransitioning(true);

    // Small delay to allow fade out
    setTimeout(() => {
      setCurrentIndex(nextVideoIndex);
      setIsTransitioning(false);
      setUserInteracted(false); // Reset interaction so auto-play logic can try again
    }, 300);
  };

  const handleVideoEnd = () => {
    handleNext();
  };

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
      setUserInteracted(true);
    } else {
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setUserInteracted(true);
        })
        .catch((err) => console.error("Play failed", err));
    }
  };

  // Setup intersection observer for the video container
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        setIsInView(entry.isIntersecting);
      });
    }, options);

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  // Handle playback based on visibility and index changes
  useEffect(() => {
    if (!videoRef.current) return;

    const video = videoRef.current;

    if (isInView && !userInteracted) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.log("Autoplay prevented:", err);
            setIsPlaying(false);
          });
      }
    } else if (!isInView && isPlaying) {
      video.pause();
      setIsPlaying(false);
    }
  }, [isInView, currentIndex, userInteracted]); // Added userInteracted dependency to prevent overriding manual pause

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="container-custom">
        <div
          ref={headerRef}
          className={`text-center mb-12 scroll-fade-up ${headerVisible ? "visible" : ""}`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary rounded-full" />
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">
              Virtual Tour
            </span>
            <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary rounded-full" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
            Experience the Lifestyle
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a closer look at the premium living spaces at Wonder Mega City.
            From expansive overviews to detailed interiors, immerse yourself in
            your future home.
          </p>
        </div>

        <div
          ref={containerRef}
          className="relative w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer"
          onClick={togglePlay}
        >
          {/* Video Player */}
          <video
            ref={videoRef}
            className={`w-full h-full object-cover transition-opacity duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}
            onEnded={handleVideoEnd}
            muted
            playsInline
            loop={false}
            src={videos[currentIndex].src}
          >
            Your browser does not support the video tag.
          </video>

          {/* Overlay Content */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${isPlaying ? "opacity-100" : "opacity-100"}`}
          >
            {/* Center Play/Pause Button */}
            <div
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-300 ${isPlaying ? "opacity-0 scale-110 group-hover:opacity-100 group-hover:scale-100" : "opacity-100 scale-100"}`}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                {isPlaying ? (
                  <Pause className="w-8 h-8 md:w-10 md:h-10 text-white fill-current" />
                ) : (
                  <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-current ml-1" />
                )}
              </div>
            </div>

            <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 pointer-events-none">
              <h3 className="text-white text-3xl md:text-4xl font-bold mb-2 drop-shadow-lg">
                {videos[currentIndex].title}
              </h3>
              <p className="text-white/90 text-lg font-medium drop-shadow-md">
                {videos[currentIndex].description}
              </p>
            </div>
          </div>

          {/* Next Video Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 p-4 rounded-full transition-all duration-300 group/btn z-10"
            aria-label="Next video"
          >
            <ChevronRight className="w-8 h-8 text-white" />

            {/* Tooltip/Label on Hover */}
            <div className="absolute right-full top-1/2 -translate-y-1/2 mr-4 bg-black/80 text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 translate-x-4 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300 pointer-events-none">
              Next: {nextVideo.title}
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-3 h-3 bg-black/80 rotate-45" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
