import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import MagneticButton from "@/components/animations/MagneticButton";

const menuItems = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Brand Story", href: "/brand-story" },
      { label: "Management", href: "/management" },
      { label: "Gallery", href: "/gallery" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  {
    label: "Our Services",
    href: "/amenities",
  },
  { label: "Our Projects", href: "/our-projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
  { label: "Offers", href: "/offers" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsApp = () => {
    window.open("https://wa.me/919928054031", "_blank");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-500 bg-background",
        isScrolled ? "bg-transparent" : "bg-background",
      )}
    >
      {/* Top Bar - Hidden on scroll */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-primary text-primary-foreground py-2 px-4 overflow-hidden"
          >
            <div className="flex items-center gap-4 w-full overflow-hidden">
              {/* Scrolling ticker */}
              <div className="marquee-container overflow-hidden flex-1">
                <div className="marquee-track flex whitespace-nowrap">
                  {[0, 1].map((i) => (
                    <span key={i} className="marquee-item inline-block text-sm font-semibold tracking-wide">
                      ✨ सिर्फ 3,10,000/- के निवेश से पाए 17,000/- मासिक assured rent for 3 years. ✨
                    </span>
                  ))}
                </div>
              </div>
              {/* T&C link — always visible */}
              <Link
                to="/terms-and-conditions"
                className="flex-shrink-0 text-xs font-semibold underline underline-offset-2 hover:text-white/80 transition-colors whitespace-nowrap pr-2"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Nav Container */}
      <div
        className={cn(
          "transition-all duration-500 container-custom px-4",
          isScrolled ? "py-2" : "py-0",
        )}
      >
        <nav
          className={cn(
            "relative transition-all duration-500 px-6 py-2 border border-transparent",
            isScrolled
              ? "bg-background/80 backdrop-blur-xl shadow-2xl border-border/50 rounded-2xl"
              : "bg-background rounded-none border-b border-border/10",
          )}
        >
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link
              to="/"
              className="flex-shrink-0 transition-transform hover:scale-105 duration-300"
            >
              <img
                src="/logo.png"
                alt="Wonder Mega City Logo"
                className={cn(
                  "transition-all duration-500 object-contain",
                  isScrolled ? "h-10" : "h-14",
                )}
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-2">
              {menuItems.map((item) => (
                <div key={item.label} className="relative group">
                  {item.children ? (
                    <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-primary transition-all rounded-full hover:bg-primary/5">
                      {item.label}
                      <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                    </button>
                  ) : (
                    <Link
                      to={item.href!}
                      className={cn(
                        "px-4 py-2 text-sm font-semibold transition-all rounded-full relative",
                        pathname === item.href
                          ? "text-primary bg-primary/10"
                          : "text-foreground/80 hover:text-primary hover:bg-primary/5",
                      )}
                    >
                      {item.label}
                      {pathname === item.href && (
                        <motion.div
                          layoutId="nav-active"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full mx-4"
                        />
                      )}
                    </Link>
                  )}

                  {/* Dropdown Menu */}
                  {item.children && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-300">
                      <div className="bg-popover rounded-xl shadow-2xl border border-border p-2 min-w-[200px] overflow-hidden">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.href}
                            className="block px-4 py-2.5 text-sm font-medium text-foreground/70 hover:bg-primary/10 hover:text-primary rounded-lg transition-all"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2">
                <ThemeToggle />
                <MagneticButton strength={20}>
                  <Button
                    variant="cta"
                    size="sm"
                    asChild
                    className="rounded-full shadow-lg hover:shadow-primary/20 transition-all font-bold px-6"
                  >
                    <Link to="/book-now">Book Now</Link>
                  </Button>
                </MagneticButton>
              </div>

              {/* Mobile Menu Toggle */}
              <div className="flex lg:hidden items-center gap-2">
                <ThemeToggle />
                <Link
                  to="/book-now"
                  className="text-xs font-bold bg-gradient-to-r from-amber-600 to-orange-500 text-white px-3 py-2 rounded-full shadow-md hover:opacity-90 transition-opacity"
                >
                  Book Now
                </Link>
                <button
                  className="p-2.5 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/60 backdrop-blur-sm z-[-1] lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[300px] bg-background border-l border-border shadow-2xl z-50 p-6 lg:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 hover:bg-muted rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-2">
                {menuItems.map((item) => (
                  <div key={item.label}>
                    {item.children ? (
                      <div className="py-2">
                        <div className="px-4 py-2 text-sm font-bold text-foreground/50 uppercase tracking-widest mb-2">
                          {item.label}
                        </div>
                        <div className="space-y-1 pl-4 border-l-2 border-primary/10">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.href}
                              className="block px-4 py-3 text-base font-medium hover:text-primary transition-colors hover:bg-primary/5 rounded-xl"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        to={item.href!}
                        className={cn(
                          "block px-4 py-4 text-lg font-bold transition-all rounded-2xl",
                          pathname === item.href
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-primary/5 hover:text-primary",
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-4 pt-8 border-t border-border">
                <Button
                  variant="cta"
                  className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl"
                  asChild
                >
                  <a href="tel:9928054031">Talk To Expert</a>
                </Button>
                <div className="flex items-center justify-center gap-6">
                  <a
                    href="tel:9928054031"
                    className="p-3 bg-muted rounded-full hover:text-primary transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                  </a>
                  <button
                    onClick={handleWhatsApp}
                    className="p-3 bg-muted rounded-full hover:text-whatsapp transition-colors"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
