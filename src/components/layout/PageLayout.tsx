import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  bannerBgImage?: string;
  bannerVideo?: string;
  bannerHeight?: string;
  hideBanner?: boolean;
}

export default function PageLayout({
  title,
  subtitle,
  children,
  bannerBgImage,
  bannerVideo,
  bannerHeight = "h-[260px] md:h-[300px]",
  hideBanner = false,
}: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ================= PAGE HEADER ================= */}
        {!hideBanner && <section
          className={`relative ${bannerHeight} overflow-hidden ${
            !bannerBgImage && !bannerVideo ? "bg-primary" : ""
          }`}
        >
          {/* Background Video (optional) */}
          {bannerVideo && (
            <>
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src={bannerVideo} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/50" />
            </>
          )}

          {/* Background Image (optional) */}
          {bannerBgImage && !bannerVideo && (
            <>
              <img
                src={bannerBgImage}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover object-bottom"
              />
              <div className="absolute inset-0 bg-black/60" />
            </>
          )}

          {/* Default gradient overlay for non-image/video pages */}
          {!bannerBgImage && !bannerVideo && (
            <div className="absolute inset-0 bg-gradient-to-b from-primary to-primary/90" />
          )}

          {/* Text */}
          <div className="relative z-10 container-custom px-4 h-full flex flex-col justify-center text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 animate-fade-in">
              {title}
            </h1>

            {subtitle && (
              <p className="text-lg text-white/80 max-w-2xl mx-auto animate-slide-up">
                {subtitle}
              </p>
            )}
          </div>
        </section>}

        {/* ================= PAGE CONTENT ================= */}
        {children}
      </main>

      <Footer />
    </div>
  );
}
