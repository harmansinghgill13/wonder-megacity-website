import { useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Shield, CheckCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";

const ALL_PROJECTS = [
  {
    id: "phase-1",
    name: "Wonder Mega City Phase I",
    location: "Alwar, Rajasthan",
    image: "/building.png",
    status: "Ready to Move",
    type: "Residential Township",
    description:
      "Wonder Mega City is our flagship residential township offering 2BHK, 3BHK, and Studio apartments at affordable prices. Located in the heart of Alwar with excellent connectivity, the project features modern amenities, landscaped gardens, and a family-friendly environment.",
    features: ["UIT Approved", "RERA Registered"],
    stats: [
      { label: "Unit Types", value: "3 BHK & Studio" },
      { label: "Possession", value: "Ready" },
    ],
    cta: "Schedule Site Visit",
  },
  {
    id: "phase-2",
    name: "Wonder Mega City Phase II",
    location: "Alwar, Rajasthan",
    image: "/phase2.jpg",
    status: "New Launch",
    type: "Phase II Expansion",
    description:
      "Due to overwhelming response and complete sell-out of previous projects, Wonder Mega City Phase II has been launched to meet growing demand. Phase II offers thoughtfully planned homes with the same commitment to quality, affordability, and timely delivery.",
    features: ["Coming Soon"],
    stats: [
      { label: "Unit Types", value: "1, 2, 3 & 4 BHK" },
      { label: "Status", value: "Booking Open" },
    ],
    cta: "Book Early",
  },
  {
    id: "wonder-kutumb",
    name: "Wonder Kutumb",
    location: "Dooghera, Rajasthan",
    image: "/projects/wonderkutumb1.jpg",
    status: "Available",
    type: "Affordable Housing",
    description:
      "Budget-friendly homes designed for community living, offering a perfect blend of simplicity and modern necessities.",
    features: ["Gated Community", "Park Facing"],
    stats: [],
    cta: "Enquire Now",
  },
  {
    id: "orchid-residency",
    name: "Orchid Residency",
    location: "Moti Dungri, Alwar",
    image: "/projects/orchid-residency.jpg",
    status: "Sold Out",
    type: "Premium Apartments",
    description:
      "A sold-out success story featuring garden-facing luxury apartments in the posh Moti Dungri area.",
    features: ["Premium Location", "Classic Architecture"],
    stats: [],
    cta: null,
  },
  {
    id: "wonder-excellency",
    name: "Wonder Excellency",
    location: "Manu Marg, Alwar",
    image: "/projects/wonder-excellency.jpg",
    status: "Sold Out",
    type: "Executive Homes",
    description:
      "Executive homes for distinguished families, offering privacy and exclusivity in a prime location.",
    features: [],
    stats: [],
    cta: null,
  },
  {
    id: "wonder-heights",
    name: "Wonder Heights",
    location: "Malviya Nagar, Alwar",
    image: "/projects/wonder-heights.jpg",
    status: "Sold Out",
    type: "High-Rise Living",
    description:
      "Elevated living with panoramic city views, setting new standards for vertical living in Alwar.",
    features: [],
    stats: [],
    cta: null,
  },
  {
    id: "wonder-residency",
    name: "Wonder Residency",
    location: "200ft Road, Alwar",
    image: "/projects/wonder-residency.jpg",
    status: "Sold Out",
    type: "Modern Living",
    description:
      "Premium 2 & 3 BHK apartments that redefined luxury living on the 200ft Road belt.",
    features: [],
    stats: [],
    cta: null,
  },
  {
    id: "wonder-mall",
    name: "Wonder Mall",
    location: "Kedal Ganj, Alwar",
    image: "/projects/wonder-mall.jpg",
    status: "Sold Out",
    type: "Commercial & Residential",
    description:
      "A landmark mixed-use development combining retail therapy with comfortable residential spaces.",
    features: [],
    stats: [],
    cta: null,
  },
  {
    id: "wonder-majesty",
    name: "Wonder Majesty",
    location: "200ft Road, Alwar",
    image: "/projects/wonder-majesty.jpg",
    status: "Sold Out",
    type: "Royal Living",
    description:
      "Regal living spaces with royal amenities, designed for those who appreciate the finer things in life.",
    features: [],
    stats: [],
    cta: null,
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(ALL_PROJECTS[0]);

  return (
    <>
      <Helmet>
        <title>Projects | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Discover completed, ongoing and sold-out residential projects by Wonder Group in Alwar. Trusted real estate with proven delivery."
        />
      </Helmet>
      <PageLayout
        title="Our Projects"
        subtitle="Completed and ongoing developments by Wonder Mega City"
      >
        <div className="bg-background min-h-screen">
          <div className="lg:flex">
            {/* ================= LEFT COLUMN (STICKY IMAGE) ================= */}
            <div className="hidden lg:block lg:w-1/2 h-screen sticky top-0 overflow-hidden bg-muted/20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img
                    src={activeProject.image}
                    alt={activeProject.name}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                  {/* Floating Title (Bottom Left) */}
                  <div className="absolute bottom-12 left-12 max-w-lg z-10">
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className={`inline-block px-3 py-1 mb-4 rounded-full border backdrop-blur-md text-sm font-semibold ${
                        activeProject.status === "Sold Out"
                          ? "bg-red-500/20 text-red-500 border-red-500/20"
                          : "bg-primary/20 text-primary border-primary/20"
                      }`}
                    >
                      {activeProject.status}
                    </motion.span>
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-5xl font-bold text-foreground font-display leading-tight"
                    >
                      {activeProject.name}
                    </motion.h2>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="w-full lg:w-1/2 relative bg-background">
              <div className="container-custom px-4 py-12 lg:py-24 lg:px-12 space-y-24">
                <div className="lg:hidden mb-12 text-center">
                  <h2 className="text-3xl font-bold font-display mb-4">
                    Explore Our World
                  </h2>
                  <p className="text-muted-foreground">
                    Scroll to see our portfolio of landmarks.
                  </p>
                </div>
                {ALL_PROJECTS.map((project, index) => (
                  <motion.div
                    key={project.id}
                    viewport={{ amount: 0.5, margin: "0px 0px -20% 0px" }}
                    onViewportEnter={() => setActiveProject(project)}
                    className="min-h-[50vh] flex flex-col justify-center"
                  >
                    {/* Mobile Image (Visible only on small screens) */}
                    <div className="lg:hidden mb-6 rounded-2xl overflow-hidden aspect-video shadow-lg">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center gap-3 text-sm text-primary font-medium uppercase tracking-wider">
                        <span className="w-8 h-px bg-primary"></span>
                        {project.type}
                      </div>

                      <h3 className="text-3xl md:text-4xl font-bold text-foreground font-display">
                        {project.name}
                      </h3>

                      <div className="flex flex-wrap gap-2">
                        {project.features.map((f) => (
                          <span
                            key={f}
                            className="flex items-center gap-1 text-xs font-semibold bg-secondary/10 text-secondary px-3 py-1 rounded-full"
                          >
                            <CheckCircle className="w-3 h-3" />
                            {f}
                          </span>
                        ))}
                      </div>

                      {/* Status Badge in Right Column */}
                      <div className="flex">
                        <span
                          className={`inline-block px-3 py-1 rounded-full border text-xs font-semibold ${
                            project.status === "Sold Out"
                              ? "bg-red-500/10 text-red-500 border-red-500/20"
                              : "bg-primary/10 text-primary border-primary/20"
                          }`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <div className="flex items-start gap-2 text-muted-foreground">
                        <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-primary" />
                        <span className="text-lg">{project.location}</span>
                      </div>

                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {project.description}
                      </p>

                      {/* Stats Grid */}
                      {project.stats.length > 0 && (
                        <div className="grid grid-cols-3 gap-4 py-6 border-y border-border/50">
                          {project.stats.map((stat) => (
                            <div key={stat.label}>
                              <p className="text-xl font-bold text-foreground">
                                {stat.value}
                              </p>
                              <p className="text-xs text-muted-foreground uppercase">
                                {stat.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {project.cta && (
                        <Button
                          variant="cta"
                          size="lg"
                          asChild
                          className="mt-4"
                        >
                          <a
                            href={`tel:${
                              project.id === "wonder-kutumb"
                                ? "9928054022"
                                : "9928054031"
                            }`}
                            className="flex items-center gap-2"
                          >
                            {project.cta} <ArrowRight className="w-4 h-4" />
                          </a>
                        </Button>
                      )}

                      {!project.cta && (
                        <span className="inline-block px-4 py-2 bg-muted text-muted-foreground rounded-lg font-medium text-sm">
                          Project Completed
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
                <div className="h-[20vh]" /> {/* Bottom spacer */}
              </div>
            </div>
          </div>
        </div>
      </PageLayout>
    </>
  );
}
