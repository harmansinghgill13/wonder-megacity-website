import { useState } from "react";
import { Link } from "react-router-dom";
import { Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const galleryImages = [
  { src: "/building.png", alt: "Building Exterior", label: "Building Design" },
  { src: "/overview.jpg", alt: "Township View", label: "Township Overview" },
  { src: "/garden.jpg", alt: "Garden Landscape", label: "Lush Gardens" },
];

export default function GallerySection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section className="section-padding bg-gradient-to-b from-background to-muted/50 relative">
      <div className="container-custom">
        <div 
          ref={headerRef}
          className={`text-center mb-12 scroll-fade-up ${headerVisible ? 'visible' : ''}`}
        >
          {/* Decorative element */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-12 h-0.5 bg-gradient-to-r from-transparent to-primary rounded-full" />
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">Gallery</span>
            <span className="w-12 h-0.5 bg-gradient-to-l from-transparent to-primary rounded-full" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-display">
            Project Gallery
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a visual tour of Wonder Mega City and see what makes it special.
          </p>
        </div>

        <div 
          ref={gridRef}
          className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 scroll-fade-up ${gridVisible ? 'visible' : ''}`}
        >
          {galleryImages.map((image, index) => (
            <div
              key={image.alt}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] shadow-lg cursor-pointer"
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                <Maximize2 className="w-8 h-8 text-white" />
                <span className="text-white font-medium">Click to Enlarge</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-white font-medium text-lg">{image.label}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
