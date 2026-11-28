import PageLayout from "@/components/layout/PageLayout";
import { motion } from "framer-motion";
import {
  Trophy,
  Target,
  Gamepad2,
  Dumbbell,
  Users,
  Utensils,
  Music,
  Wifi,
  Coffee,
  Armchair,
  Flower2,
  BookOpen,
  Dice5,
  Activity,
} from "lucide-react";

// Images

import billiardsImg from "../assets/clubhouse/clubhouse-billiards.png";
import kidsGamesImg from "../assets/clubhouse/clubhouse-kids-games.png";
import gymImg from "../assets/clubhouse/clubhouse-gym.png";
import receptionImg from "../assets/clubhouse/clubhouse-reception.png";
import kitchenImg from "../assets/clubhouse/clubhouse-kitchen.jpg";
import yogaImg from "../assets/clubhouse/yoga.jpg";
import libraryImg from "../assets/clubhouse/elibrary.jpg";
import chessImg from "../assets/clubhouse/chess.jpg";
import soccerImg from "../assets/clubhouse/soccer.jpg";
import seniorImg from "../assets/clubhouse/senior.jpg";
import { Helmet } from "react-helmet-async";

const features = [
  {
    icon: Trophy,
    label: "Table Tennis",
    description: "Professional grade tables for spirited matches",
    color: "text-amber-400",
    bg: "bg-black/40",
    image: "/amenities/tabletennis.jpg",
    delay: 0.1,
  },
  {
    icon: Target,
    label: "Billiards",
    description: "Classic pool tables for leisure and competition",
    color: "text-emerald-400",
    bg: "bg-black/40",
    image: "/amenities/billiards.jpg",
    delay: 0.2,
  },
  {
    icon: Gamepad2,
    label: "Kids Indoor Games",
    description: "Safe and engaging play area for children",
    color: "text-blue-400",
    bg: "bg-black/40",
    image: "/amenities/kidszone.jpeg",
    delay: 0.3,
  },
  {
    icon: Dumbbell,
    label: "Covered Gym",
    description: "State-of-the-art equipment for your fitness journey",
    color: "text-red-400",
    bg: "bg-black/40",
    image: "/amenities/gym.jpg",
    delay: 0.4,
  },
  {
    icon: Users,
    label: "Reception Area",
    description: "Welcoming lobby with concierge services",
    color: "text-purple-400",
    bg: "bg-black/40",
    image: "/amenities/clubhouse.jpeg",
    delay: 0.5,
  },
  {
    icon: Utensils,
    label: "Cloud Kitchen",
    description: "Gourmet dining options at your doorstep",
    color: "text-orange-400",
    bg: "bg-black/40",
    image: "/amenities/cloudkitchen.jpg",
    delay: 0.6,
  },
  {
    icon: Flower2,
    label: "Yoga",
    description: "Serene space for meditation and wellness",
    color: "text-rose-400",
    bg: "bg-rose-900/40",
    image: "/amenities/yoga.jpg",
    delay: 0.7,
  },
  {
    icon: BookOpen,
    label: "E-Library",
    description: "Digital collection for knowledge seekers",
    color: "text-sky-400",
    bg: "bg-sky-900/40",
    image: "/amenities/elibrary.png",
    delay: 0.8,
  },
  {
    icon: Users,
    label: "Senior Citizen Club",
    description: "Dedicated space for community elders",
    color: "text-teal-400",
    bg: "bg-teal-900/40",
    image: "/amenities/60.jpeg",
    delay: 0.9,
  },
  {
    icon: Dice5,
    label: "Carrom Board Game",
    description: "Classic board games for mental recreation",
    color: "text-violet-400",
    bg: "bg-violet-900/40",
    image: "/amenities/carrom.jpg",
    delay: 1.0,
  },
  {
    icon: Activity,
    label: "Hand Soccer",
    description: "Outdoor field for sports enthusiasts",
    color: "text-green-400",
    bg: "bg-green-900/40",
    image: "/amenities/soccer.jpg",
    delay: 1.1,
  },
];

const additionalAmenities = [
  { icon: Music, label: "Music Equipped Hall" },
  { icon: Wifi, label: "High-Speed Wi-Fi" },
  { icon: Armchair, label: "Waiting  Area" },
  { icon: Coffee, label: "Common Washrooms" },
   { icon: Coffee, label: "R.O Water" },
   { icon: Coffee, label: "Fully Air-Conditioned Spaces (Yoga Hall, GYM, T.T Room, Billiards, Senior Citizen & Kids Play Area)" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
    },
  },
} as const;

export default function Clubhouse() {
  return (
    <>
      <Helmet>
        <title>Clubhouse | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Discover the clubhouse at Wonder Mega City featuring modern amenities, recreational spaces, and community areas designed for family living."
        />
        <meta
          name="keywords"
          content="Clubhouse in Alwar, Luxury clubhouse, Modern amenities, Indoor games, Gym in Alwar, Community living, Wonder Mega City Clubhouse, Table Tennis, Billiards, Kids play area, Yoga, Library"
        />
      </Helmet>
      <PageLayout
        title="The Clubhouse"
        subtitle="Experience the epitome of luxury and leisure at our world-class clubhouse"
      >
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 -z-10" />
          <div className="container-custom px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                Your Exclusive Retreat
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Step into a world of recreation and relaxation. Our clubhouse is
                designed to be the heart of the community, offering premium
                facilities for fitness, entertainment, and social gatherings.
              </p>
            </motion.div>

            {/* Main Features Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.label}
                  variants={itemVariants}
                  className="group relative h-80 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                >
                  {/* Background Image or Gradient */}
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                    {feature.image ? (
                      <img
                        src={feature.image}
                        alt={feature.label}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className={`w-full h-full ${feature.bg}`} />
                    )}
                  </div>

                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-90" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-8">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <feature.icon className={`w-7 h-7 ${feature.color}`} />
                    </div>

                    <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-primary-foreground transition-colors transform translate-y-2 group-hover:translate-y-0 duration-300">
                      {feature.label}
                    </h3>

                    <p className="text-white/80 text-sm leading-relaxed transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-75">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Additional Features Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10"
            >
              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold mb-4">Wait, There's More!</h3>
                <p className="text-muted-foreground">
                  Everything you need for a modern lifestyle
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {additionalAmenities.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-background shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300 border border-border/50"
                  >
                    <div className="p-3 rounded-full bg-primary/10 text-primary mb-2">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <span className="font-medium text-sm text-center">
                      {item.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
