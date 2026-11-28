import PageLayout from "@/components/layout/PageLayout";
import heroImage from "@/assets/hero-township.jpg";
import { useState } from "react";
import buildingImage from "@/assets/building-render.jpg";
import familyImage from "@/assets/happy-family.jpg";
import { Helmet } from "react-helmet-async";

const galleryImages = [
  {
    src: "/gallery/architecture.jpg",
    alt: "Project Architecture",
    category: "Architecture",
  },
  {
    src: "/gallery/exterior.jpg",
    alt: "Building Exterior",
    category: "Exterior",
  },

  { src: familyImage, alt: "Happy Residents", category: "Community" },
];

export default function Gallery() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  return (
    <>
      <Helmet>
        <title>Gallery | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Explore photos of Wonder Mega City including project layouts, architecture, amenities, and lifestyle spaces designed for modern family living."
        />
      </Helmet>
      <PageLayout
        title="Gallery"
        subtitle="Take a visual tour of Wonder Mega City"
      >
        <section className="section-padding bg-background">
          <div className="container-custom px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer"
                  onClick={() => setLightboxImage(image.src)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div>
                      <span className="text-xs text-accent font-medium">
                        {image.category}
                      </span>
                      <p className="text-white font-semibold">{image.alt}</p>
                      <p className="text-white/80 text-xs mt-1">
                        Click to enlarge
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lightbox Modal */}
          {lightboxImage && (
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[999] animate-fade-in"
              onClick={() => setLightboxImage(null)}
            >
              <img
                src={lightboxImage}
                alt="Enlarged preview"
                className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg animate-zoom-in"
              />
            </div>
          )}
        </section>

        {/* Animations */}
        <style>{`
        .animate-fade-in {
          animation: fadeIn 0.25s ease-out;
        }
        .animate-zoom-in {
          animation: zoomIn 0.25s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
        @keyframes zoomIn {
          from { transform: scale(0.8); opacity: 0 }
          to { transform: scale(1); opacity: 1 }
        }
      `}</style>
      </PageLayout>
    </>
  );
}
