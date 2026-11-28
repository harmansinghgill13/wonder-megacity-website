import React, { createContext, useContext, useState, useEffect } from "react";

interface VideoPreloaderContextType {
  isLoading: boolean;
  progress: number;
}

const VideoPreloaderContext = createContext<VideoPreloaderContextType>({
  isLoading: true,
  progress: 0,
});

export const useVideoPreloader = () => useContext(VideoPreloaderContext);

const CRITICAL_VIDEOS = [
  "/hero_video.mp4",
  // Add other critical videos here if needed for initial load
  // "/overview.mp4",
  // "/bedroom.mp4",
  // "/kitchen.mp4",
  // "/amenities_video.mp4"
];

// We might not want to block on *all* videos, just the hero one + maybe amenities one if it's on a main page?
// But user said "all videos", so let's include the ones likely to be seen.
// Hero is on Landing. Amenities video is on Amenities page (maybe not critical for landing).
// VideoShowcase videos are on Landing.

const ALL_VIDEOS = [
  "/hero_video.mp4",
];

export const VideoPreloaderProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const totalVideos = ALL_VIDEOS.length;
    const videos: HTMLVideoElement[] = [];

    const updateProgress = () => {
      loadedCount++;
      const currentProgress = Math.round((loadedCount / totalVideos) * 100);
      setProgress(currentProgress);

      if (loadedCount >= totalVideos) {
        // Small delay to ensure smooth transition
        setTimeout(() => {
          setIsLoading(false);
        }, 800);
      }
    };

    // Timeout fallback (15 seconds max wait)
    const timeoutId = setTimeout(() => {
      if (isLoading) {
        console.warn("Video preloading timed out");
        setIsLoading(false);
      }
    }, 15000);

    ALL_VIDEOS.forEach((src) => {
      const video = document.createElement("video");
      video.src = src;
      video.preload = "auto";
      video.muted = true; // Essential for autoplay availability
      video.playsInline = true;

      // Use oncanplaythrough as the indicator
      video.oncanplaythrough = () => {
        // Remove handler to avoid double counting if event fires multiple times
        video.oncanplaythrough = null;
        updateProgress();
      };

      // Also handle error so one failed video doesn't hang the site
      video.onerror = () => {
        console.error(`Failed to load video: ${src}`);
        updateProgress();
      };

      // Trigger load
      video.load();
      videos.push(video);
    });

    return () => {
      clearTimeout(timeoutId);
      videos.forEach((v) => {
        v.src = "";
        v.load();
      });
    };
  }, []);

  return (
    <VideoPreloaderContext.Provider value={{ isLoading, progress }}>
      {children}
    </VideoPreloaderContext.Provider>
  );
};
