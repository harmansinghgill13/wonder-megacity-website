import { Phone, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

const contactButtons = [
  {
    id: "whatsapp",
    icon: MessageCircle,
    label: "WhatsApp Us",
    href: "https://wa.me/919928054031",
    bg: "bg-green-500 hover:bg-green-600",
  },
  {
    id: "phone",
    icon: Phone,
    label: "Call Now",
    href: "tel:+919928054031",
    bg: "bg-primary hover:bg-primary/90",
  },
];

export default function FloatingContactButtons() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {contactButtons.map((btn, index) => (
        <a
          key={btn.id}
          href={btn.href}
          target={btn.id === "whatsapp" ? "_blank" : undefined}
          rel="noopener noreferrer"
          style={{
            transitionDelay: `${index * 100}ms`,
          }}
          className={`
            group
            relative
            flex items-center
            w-44 h-14
            ${btn.bg}
            text-white
            shadow-xl
            rounded-l-full
            overflow-hidden
            transform
            transition-all duration-500
            ${mounted ? "translate-x-[calc(100%-3.5rem)]" : "translate-x-full"}
            hover:translate-x-0
          `}
        >
          {/* Icon */}
          <div className="w-14 h-14 flex items-center justify-center shrink-0">
            <btn.icon className="w-6 h-6" />
          </div>

          {/* Text */}
          <span
            className="
              text-sm font-semibold whitespace-nowrap
              opacity-0 translate-x-4
              group-hover:opacity-100 group-hover:translate-x-0
              transition-all duration-300
            "
          >
            {btn.label}
          </span>
        </a>
      ))}
    </div>
  );
}
