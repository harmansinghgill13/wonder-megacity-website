import { useState, useRef, useEffect } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/animations/Reveal";

type ProjectStatus = "completed" | "ongoing" | "soldout" | "comingsoon";

interface Project {
  id: string;
  name: string;
  location: string;
  image: string;
  status: ProjectStatus;
  description: string;
  disableLink?: boolean;
}

const projects: Project[] = [
  {
    id: "wonder-kutumb",
    name: "Wonder Kutumb",
    location: "Alwar, Rajasthan",
    image: "projects/wonderkutumb1.jpg",
    status: "ongoing",
    description:
      "Affordable 1 & 2 BHK homes designed for modern community living in Alwar",
  },
  {
    id: "wonder-mega-city-phase-1",
    name: "Wonder Mega City Phase-1",
    location: "Alwar, Rajasthan",
    image: "/building.png",
    status: "completed",
    description: "The flagship ready-to-move phase of our integrated township.",
    disableLink: true,
  },
  {
    id: "wonder-mega-city-phase-2",
    name: "Wonder Mega City Phase-2",
    location: "Alwar, Rajasthan",
    image: "/phase2.jpg",
    status: "comingsoon",
    description:
      "The next evolution of luxury living. Pre-launch offers starting soon.",
  },
  {
    id: "wonder-residency",
    name: "Wonder Residency",
    location: "Alwar, Rajasthan",
    image: "/projects/wonder-residency.jpg",
    status: "soldout",
    description: "Premium 2 & 3 BHK apartments with modern amenities",
  },
  {
    id: "wonder-heights",
    name: "Wonder Heights",
    location: "Alwar, Rajasthan",
    image: "/projects/wonder-heights.jpg",
    status: "soldout",
    description: "Elevated living with panoramic city views",
  },
  {
    id: "wonder-mall",
    name: "Wonder Mall",
    location: "Alwar, Rajasthan",
    image: "/projects/wonder-mall.jpg",
    status: "soldout",
    description:
      "A landmark mixed-use development combining retail therapy with comfortable residential spaces.",
  },
  {
    id: "orchid-residency",
    name: "Orchid Residency",
    location: "Alwar, Rajasthan",
    image: "/projects/orchid-residency.jpg",
    status: "soldout",
    description: "Garden-facing luxury apartments",
  },
  {
    id: "wonder-excellency",
    name: "Wonder Excellency",
    location: "Alwar, Rajasthan",
    image: "/projects/wonder-excellency.jpg",
    status: "soldout",
    description: "Executive homes for distinguished families",
  },
  {
    id: "wonder-majesty",
    name: "Wonder Majesty",
    location: "Alwar, Rajasthan",
    image: "/projects/wonder-majesty.jpg",
    status: "soldout",
    description: "Regal living spaces with royal amenities",
  },
];

const tabs: { id: ProjectStatus; label: string }[] = [
  { id: "completed", label: "Completed" },
  { id: "ongoing", label: "Ongoing" },
  { id: "soldout", label: "Sold Out" },
];

const statusConfig: Record<
  ProjectStatus,
  { badge: string; className: string }
> = {
  completed: {
    badge: "Completed",
    className: "bg-green-500/90 text-white",
  },
  ongoing: {
    badge: "Ongoing",
    className: "bg-secondary text-secondary-foreground",
  },
  soldout: {
    badge: "Sold Out",
    className: "bg-destructive/90 text-destructive-foreground",
  },
  comingsoon: {
    badge: "Coming Soon",
    className: "bg-amber-500 text-white",
  },
};

function useIntersectionObserver() {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, isInView };
}

export default function ProjectsShowcase() {
  const [activeTab, setActiveTab] = useState<ProjectStatus>("completed");
  const [animateCards, setAnimateCards] = useState(false);
  const { ref: headerRef, isInView: headerVisible } = useIntersectionObserver();

  const filteredProjects = projects.filter((p) => {
    if (activeTab === "ongoing")
      return p.status === "ongoing" || p.status === "comingsoon";
    return p.status === activeTab;
  });

  // Reset animation when tab changes
  useEffect(() => {
    setAnimateCards(false);
    const timer = setTimeout(() => setAnimateCards(true), 50);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <section className="section-padding bg-background relative overflow-hidden">
      {/* Rajasthani arch pattern */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-secondary to-gold" />

      {/* Decorative jali pattern */}
      <div className="absolute inset-0 rajasthani-jali opacity-10" />

      <div className="container-custom relative">
        {/* Header */}
        <Reveal width="100%">
          <div className="text-center mb-10 transition-all duration-500">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-16 h-0.5 bg-gradient-to-r from-transparent via-secondary to-primary rounded-full" />
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">
                Our Portfolio
              </span>
              <span className="w-16 h-0.5 bg-gradient-to-l from-transparent via-secondary to-primary rounded-full" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground font-display mb-4">
              Thoughtfully Designed Apartments in Alwar, Rajasthan
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The apartments at Wonder Mega City are built to maximize space,
              ventilation, and natural light. With smart layouts and
              contemporary design, these apartments in Alwar, Rajasthan are
              ideal for modern urban living.
            </p>
          </div>
        </Reveal>

        {/* Tabs */}
        <div className="flex justify-center gap-2 md:gap-4 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 md:px-8 py-3 rounded-full font-medium text-sm md:text-base transition-all duration-300 ${
                activeTab === tab.id
                  ? "text-primary-foreground bg-gradient-to-r from-primary to-secondary"
                  : "text-muted-foreground hover:text-foreground bg-muted/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              animate={animateCards}
            />
          ))}
        </div>

        {/* View All CTA */}
        <div
          style={{ opacity: headerVisible ? 1 : 0 }}
          className="text-center mt-10 transition-opacity duration-500 delay-300"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <Link to="/our-projects">
              View All Projects
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  animate,
}: {
  project: Project;
  index: number;
  animate: boolean;
}) {
  const isSoldOut = project.status === "soldout";
  const config = statusConfig[project.status];

  return (
    <div
      style={{
        opacity: animate ? 1 : 0,
        transform: animate ? "translateY(0)" : "translateY(30px)",
        transitionDelay: `${index * 100}ms`,
      }}
      className="group relative overflow-hidden rounded-xl shadow-lg transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
            isSoldOut ? "grayscale-[30%]" : ""
          }`}
        />
      </div>

      {/* Sold Out Ribbon */}
      {isSoldOut && (
        <div className="absolute top-6 -left-8 w-32 bg-destructive text-destructive-foreground text-xs font-bold uppercase py-1 text-center transform -rotate-45 shadow-lg">
          Sold Out
        </div>
      )}

      {/* Hover Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/60 to-transparent
             opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <div
          className="absolute bottom-0 left-0 right-0 p-6
               transform translate-y-4 group-hover:translate-y-0
               transition-transform duration-300
               z-10"
        >
          <h3 className="text-xl font-bold text-background mb-1 font-display">
            {project.name}
          </h3>

          <div className="flex items-center gap-1 text-background/80 text-sm mb-3">
            <MapPin className="w-3 h-3" />
            {project.location}
          </div>

          <p className="text-background/70 text-sm mb-4 line-clamp-2">
            {project.description}
          </p>

          {isSoldOut ? (
            <p className="text-xs text-background/60 italic">
              Fully Sold – Limited availability in new phases
            </p>
          ) : project.status === "comingsoon" ? (
            <p className="text-sm text-background/90 font-medium italic">
              Pre-launch offers coming soon
            </p>
          ) : project.disableLink ? (
            <p className="text-sm text-background/90 font-medium italic">
              Project Delivered
            </p>
          ) : (
            <Button
              asChild
              size="sm"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 group/btn"
            >
              <Link to={`/projects/${project.id}`} className="cursor-pointer">
                Explore Now
                <ArrowRight className="ml-1 w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Default visible info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/80 to-transparent group-hover:opacity-0 transition-opacity duration-300">
        <h3 className="text-lg font-bold text-background font-display">
          {project.name}
        </h3>
        <div className="flex items-center gap-1 text-background/80 text-sm">
          <MapPin className="w-3 h-3" />
          {project.location}
        </div>
      </div>
    </div>
  );
}
