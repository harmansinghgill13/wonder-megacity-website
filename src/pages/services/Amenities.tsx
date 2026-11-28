import PageLayout from "@/components/layout/PageLayout";
import { Link } from "react-router-dom";
import {
  Droplets,
  Zap,
  Trees,
  Car,
  Shield,
  PlayCircle,
  Dumbbell,
  Building,
  Wifi,
  Wind,
  Users,
  Coffee,
  TrainFront,
  Bed,
  BookOpen,
  Utensils,
  Briefcase,
  Tv,
  Trash2,
  Bike,
  Bath,
  Footprints,
  Target,
  PartyPopper,
  Smile,
  Activity,
  Key,
  Tag,
  Wrench,
  Hammer,
  Landmark,
  ShieldCheck,
  Flame,
  BadgeCheck,
  ArrowUpFromLine,
  Recycle,
  CloudRain,
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Helmet } from "react-helmet-async";

const otherServices = [
  {
    icon: Key,
    label: "Rent",
    description: "Find rental properties easily",
  },
  {
    icon: Tag,
    label: "Sale",
    description: "Exclusive properties for sale",
  },
  {
    icon: Wrench,
    label: "Maintenance",
    description: "Reliable maintenance services",
  },
  {
    icon: Hammer,
    label: "Construction",
    description: "Quality construction solutions",
  },
];

const amenities = [
  {
    icon: Building,
    label: "Club House (60+)",
    description: "Multipurpose hall for events and gatherings",
  },
  {
    icon: Droplets,
    label: "24/7 Water Supply",
    description: "Continuous water supply with underground storage",
  },
  {
    icon: Zap,
    label: "Power Backup",
    description: "Uninterrupted power supply for common areas",
  },
  

  {
    icon: Car,
    label: "Parking Facility",
    description: "Secure covered parking for residents",
  },
  {
    icon: Shield,
    label: "24/7 Security",
    description: "Round-the-clock security with CCTV",
  },
  {
    icon: PlayCircle,
    label: "Children's Play Area",
    description: "Safe and fun playground for kids",
  },
  {
    icon: Dumbbell,
    label: "Fully Equipped Gym",
    description:
      "Modern fitness facilities designed for daily workouts and healthy living",
  },
  {
    icon: Wifi,
    label: "24/7 Wi-Fi",
    description: "Fiber-optic internet infrastructure in common areas",
  },
  {
    icon: Zap,
    label: "E-Vehicle Charging Station",
    description: "Uninterrupted power supply for to charge your E-Vehicles",
  },
  {
    icon: Coffee,
    label: "Shopping Center",
    description: "On-site shopping for daily needs",
  },
  {
    icon: Users,
    label: "Senior Citizen Club",
    description: "Dedicated recreational space for seniors",
  },
  {
    icon: Bed,
    label: "Guest House",
    description: "Comfortable accommodation for visiting guests",
  },
  {
    icon: BookOpen,
    label: "E-Library",
    description: "Digital library with internet access for study and work",
  },
  {
    icon: Bike,
    label: "E-Rickshaw Facility",
    description: "Eco-friendly internal transport within the township",
  },
  {
    icon: Utensils,
    label: "Outdoor Catering",
    description: "Facility for hosting events and parties",
  },
  {
    icon: Bed,
    label: "Driver Dormitory",
    description: "Resting quarters for drivers",
  },
  {
    icon: Briefcase,
    label: "Society Office",
    description: "Administrative office for society management",
  },
  {
    icon: Bath,
    label: "Common Washrooms",
    description: "Convenient facilities in common areas",
  },
  {
    icon: Tv,
    label: "Local Cable Infrastructure",
    description: "Pre-wired for local cable network",
  },
  {
    icon: Trash2,
    label: "Garbage Collection",
    description: "Efficient waste management and collection",
  },
  {
    icon: Car,
    label: "Car Wash Area",
    description: "Dedicated point for vehicle cleaning",
  },
  {
    icon: Landmark,
    label: "Jain Temple",
    description: "Spiritual place for peace and prayer",
  },
  {
    icon: Landmark,
    label: "Hindu Temple",
    description: "Place of worship within the premises",
  },
  {
    icon: ShieldCheck,
    label: "Earthquake Resistant",
    description: "Structure designed for maximum safety",
  },
  {
    icon: Flame,
    label: "Fire Fighting System",
    description: "Advanced fire safety measures installed",
  },
  {
    icon: BadgeCheck,
    label: "ISI Branded Fittings",
    description: "Quality assured fittings in all units",
  },
  {
    icon: ArrowUpFromLine,
    label: "High Quality Lifts",
    description: "Fast and reliable elevators",
  },
  {
    icon: Recycle,
    label: "Sewage Treatment",
    description: "Eco-friendly waste management plant",
  },
  {
    icon: CloudRain,
    label: "Rain Water Harvesting",
    description: "Sustainable water conservation system",
  },
  {
    icon: Building,
    label: "Fully AC Clubhouse",
    description: "Clubhouse Amenites Equipped with Ac",
  },
  {
    icon: PartyPopper,
    label: "Banquet Hall/Party Lawn",
    description: "Dedicated space for community celebrations",
  },
];

const phase2Amenities = [
  {
    icon: Dumbbell,
    label: "Open Gym",
    description: "Outdoor fitness equipment and exercise zone",
  },
  {
    icon: Activity,
    label: "Half Basket Ball",
    description: "Standard size basketball court",
  },
  {
    icon: Smile,
    label: "Open Kids Play Area",
    description: "Spacious outdoor play zone for children",
  },
  {
    icon: Target,
    label: "Cricket Net",
    description: "Practice nets for cricket enthusiasts",
  },
  {
    icon: Wind,
    label: "Badminton Court",
    description: "Outdoor badminton court layout",
  },
  {
    icon: Trees,
    label: "Green Area/Park",
    description: "Extensive lush green parks and sitting areas",
  },
  
  {
    icon: Footprints,
    label: "Jogging Track",
    description: "Paved track for jogging and walking",
  },
];

export default function Amenities() {
  return (
    <>
      <Helmet>
        <title>Amenities | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Explore modern amenities at Wonder Mega City Alwar including 24/7 security, power backup, green spaces and family-friendly facilities."
        />
        <meta
          name="keywords"
          content="Amenities in Wonder Mega City, Gated community amenities, 24/7 security, Power backup, Landscaped gardens, Kids play area, Jogging track, Modern living in Alwar, Residential project amenities"
        />
      </Helmet>
      <PageLayout
        title="Amenities"
        subtitle="World-class amenities for comfortable modern living"
        bannerVideo="/amenities_video.mp4"
        bannerHeight="h-[400px] md:h-[500px]"
      >
        {/* Services Carousel */}
        <section className="py-12 bg-muted/30">
          <div className="container-custom px-4">
            <div className="text-center mb-10">
              <span className="text-primary font-medium text-sm uppercase tracking-wider mb-2 block">
                Our Services
              </span>
              <h2 className="text-3xl font-bold text-foreground font-display">
                One-Stop Solutions
              </h2>
            </div>

            <div className="flex justify-center">
              <Carousel
                plugins={[
                  Autoplay({
                    delay: 3000,
                  }),
                ]}
                opts={{
                  align: "start",
                  loop: true,
                }}
                className="w-full max-w-xl"
              >
                <CarouselContent className="-ml-2">
                  {otherServices.map((service) => (
                    <CarouselItem
                      key={service.label}
                      className="pl-2 basis-1/2"
                    >
                      <div className="card-elevated p-4 text-center h-full border border-border/50 bg-background flex flex-col items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2 text-primary">
                          <service.icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-base font-bold mb-1">
                          {service.label}
                        </h3>
                        <p className="text-muted-foreground text-xs">
                          {service.description}
                        </p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="-left-4" />
                <CarouselNext className="-right-4" />
              </Carousel>
            </div>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-custom px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {amenities.map((amenity) =>
                amenity.label.includes("Club House") ? (
                  <Link
                    key={amenity.label}
                    to="/clubhouse"
                    className="card-elevated p-6 text-center group hover:scale-105 transition-transform duration-300 block cursor-pointer ring-2 ring-primary/20 hover:ring-primary/50"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary transition-colors">
                      <amenity.icon className="w-8 h-8 text-secondary group-hover:text-secondary-foreground transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 flex items-center justify-center gap-2">
                      {amenity.label}
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        New
                      </span>
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {amenity.description}
                    </p>
                  </Link>
                ) : (
                  <div
                    key={amenity.label}
                    className="card-elevated p-6 text-center group hover:scale-105 transition-transform duration-300"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/20 flex items-center justify-center group-hover:bg-secondary transition-colors">
                      <amenity.icon className="w-8 h-8 text-secondary group-hover:text-secondary-foreground transition-colors" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {amenity.label}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {amenity.description}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        </section>

        {/* Phase 2 Amenities Section */}
        <section className="section-padding bg-muted/50">
          <div className="container-custom px-4">
            <div className="text-center mb-12">
              <span className="text-primary font-medium text-sm uppercase tracking-wider mb-2 block">
                Expected Soon
              </span>
              <h2 className="text-3xl font-bold text-foreground font-display">
                Phase 2 & 3 Amenities
              </h2>
              <p className="text-muted-foreground mt-2">
                Coming soon to enhance your lifestyle further
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {phase2Amenities.map((amenity) => (
                <div
                  key={amenity.label}
                  className="card-elevated p-6 text-center group hover:scale-105 transition-transform duration-300 bg-background border border-border/50"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <amenity.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {amenity.label}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {amenity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
