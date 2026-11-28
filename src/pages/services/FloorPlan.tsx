import PageLayout from "@/components/layout/PageLayout";
import {
  BedDouble,
  Bath,
  Maximize,
  Phone,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Helmet } from "react-helmet-async";

const floorPlans = [
  {
    type: "3 BHK",
    area: "825 sq.ft.",
    bedrooms: 3,
    bathrooms: 2,
    features: [
      "Living Room",
      "3 Bedrooms",
      "Kitchen",
      "2 Bathrooms",
      "Balcony",
      "Dining Area",
    ],
    coverImage: "/3BHK.png",
    images: ["/3BHK.png", "/3BHK_3D.png"],
  },
  
];

export default function FloorPlan() {
  const [selectedPlan, setSelectedPlan] = useState<
    (typeof floorPlans)[0] | null
  >(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const openLightbox = (plan: (typeof floorPlans)[0]) => {
    setSelectedPlan(plan);
    setActiveSlide(0);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPlan) return;
    setActiveSlide((prev) => (prev + 1) % selectedPlan.images.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedPlan) return;
    setActiveSlide(
      (prev) =>
        (prev - 1 + selectedPlan.images.length) % selectedPlan.images.length
    );
  };

  return (
    <>
      <Helmet>
        <title>Floor Plans | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="View detailed 3BHK and studio apartment floor plans at Wonder Mega City Alwar. Smart layouts designed for comfortable living."
        />
      </Helmet>
      <PageLayout
        title="Floor Plans"
        subtitle="Choose from thoughtfully designed floor plans for your family"
      >
        <section className="section-padding bg-background">
          <div className="container-custom px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {floorPlans.map((plan) => (
                <div
                  key={plan.type}
                  className="card-elevated overflow-hidden flex flex-col"
                >
                  <div
                    className="aspect-video bg-muted relative group cursor-pointer overflow-hidden"
                    onClick={() => openLightbox(plan)}
                  >
                    <img
                      src={plan.coverImage}
                      alt={plan.type}
                      className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                      <Maximize className="w-8 h-8 text-white" />
                      <span className="text-white font-medium">
                        Click to Enlarge
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-foreground">
                        {plan.type}
                      </h3>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Maximize className="w-4 h-4" />
                        {plan.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <BedDouble className="w-4 h-4" />
                        {plan.bedrooms} Bed
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="w-4 h-4" />
                        {plan.bathrooms} Bath
                      </span>
                    </div>

                    <ul className="space-y-1 text-sm text-muted-foreground mb-6">
                      {plan.features.map((feature) => (
                        <li key={feature}>• {feature}</li>
                      ))}
                    </ul>

                    <Button variant="hero" className="w-full mt-auto" asChild>
                      <a
                        href="tel:9928054031"
                        className="flex items-center gap-2 justify-center"
                      >
                        <Phone className="w-4 h-4" />
                        Enquire Now
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox Carousel */}
        <Dialog
          open={!!selectedPlan}
          onOpenChange={() => setSelectedPlan(null)}
        >
          <DialogContent className="max-w-5xl p-0 overflow-hidden bg-white/95 border-none shadow-2xl">
            {selectedPlan && (
              <div className="relative w-full aspect-video flex items-center justify-center bg-white p-4">
                {/* Close Button implementation often handled by DialogContent but explicit control can be nice if needed, defaulting to standard dialog close behavior usually works well but let's ensure image is main focus */}

                <img
                  src={selectedPlan.images[activeSlide]}
                  alt={`${selectedPlan.type} View ${activeSlide + 1}`}
                  className="w-full h-full object-contain"
                />

                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-foreground transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-foreground transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>

                {/* Dots Indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {selectedPlan.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        activeSlide === idx
                          ? "bg-primary"
                          : "bg-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>

                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded text-sm font-semibold shadow-sm">
                  {activeSlide === 0 ? "Floor Plan" : "3D View"}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </PageLayout>
    </>
  );
}
