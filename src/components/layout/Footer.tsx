import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Youtube,
  Download,
  ShieldCheck,
  Shield,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background pt-12 pb-6 relative">
      {/* Subtle architectural grid texture */}
      <div className="absolute inset-0 texture-grid pointer-events-none" />
      {/* Main Footer Grid */}
      <div className="container-custom pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Wonder Mega City Logo"
                className="h-12 w-auto object-contain"
              />
              <span className="font-bold text-xl">Wonder Mega City</span>
            </div>

            <p className="text-background/70 text-sm leading-relaxed mb-6">
              One of the most trusted infrastructure & construction companies in
              Alwar-NCR, committed to building high-quality, affordable homes.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mb-6">
              {[
                {
                  icon: Facebook,
                  url: "https://www.facebook.com/wondermegacityalwar",
                },
                {
                  icon: Instagram,
                  url: "https://www.instagram.com/wondermegacity/",
                },
                {
                  icon: Youtube,
                  url: "https://www.youtube.com/@wonder-group",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Brochure Button */}
            <a
              href="/wonder-mega-city-brochure.pdf"
              target="_blank"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Brochure
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/brand-story" },
                { label: "Floor Plan", href: "/floor-plan" },
                { label: "Amenities", href: "/amenities" },
                { label: "Contact Us", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy-policy" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <ul className="space-y-4 text-sm">
            {/* Address */}
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />

              <a
                href="https://share.google/FcuP8ucq35UM2dCFc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 leading-relaxed hover:text-primary transition-colors"
              >
                200 Ft Rd, near Wonder Residency, Alwar,
                Rajasthan 301001
              </a>
            </li>

            {/* Phone */}
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <a
                href="tel:9928054031"
                className="text-background/70 hover:text-primary transition-colors leading-relaxed"
              >
                +91 99280 54031
              </a>
            </li>

            {/* Email */}
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <a
                href="mailto:saagarbuildestate@gmail.com"
                className="text-background/70 hover:text-primary transition-colors leading-relaxed"
              >
                saagarbuildestate@gmail.com
              </a>
            </li>

            {/* RERA */}
            <li className="flex gap-3">
              <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="leading-relaxed">
                <p className="font-semibold text-background/80">RERA No:</p>
                <p className="font-semibold text-background/80">
                  RAJ/P/2022/2037
                </p>
                <a
                  href="/RERA_Document.pdf"
                  target="_blank"
                  className="text-primary underline text-sm hover:text-primary/80"
                >
                  Verify RERA Certificate
                </a>
              </div>
            </li>
          </ul>

          {/* Opening Hours */}
          <div>
            <div className="p-5 rounded-lg bg-background/10 border border-background/20 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-orange-400" />
                </div>
                <h3 className="font-semibold text-lg text-background">
                  Opening Hours
                </h3>
              </div>

              {/* No overflow + responsive */}
              <div className="space-y-4 text-sm">
                {/* Row 1 */}
                <div className="flex flex-wrap justify-between items-center gap-x-2">
                  <span className="text-background/80">Monday – Sunday</span>
                  <span className="font-semibold text-background whitespace-nowrap">
                    10:00 am – 06:00 pm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 mt-6">
        <div className="container-custom py-4 px-4 text-center text-sm text-background/50">
          © {new Date().getFullYear()} Wonder Mega City. All rights reserved.
          <br />
          <span className="text-background/40 text-xs">
            Powered by{" "}
            <a
              href="https://www.kevnitdigital.com/"
              target="_blank"
              className="underline hover:text-primary"
            >
              Kevnit Digital Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
