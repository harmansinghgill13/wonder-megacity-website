import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Copy, CheckCircle, Smartphone, ShieldCheck, BadgeIndianRupee, TrendingUp } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import { PageTransition } from "@/components/animations/PageTransition";
import { Reveal } from "@/components/animations/Reveal";
import BookingFormPopup from "@/components/BookingFormPopup";

const paymentApps = [
  { name: "Google Pay", color: "#4285F4", letter: "G" },
  { name: "PhonePe", color: "#5F259F", letter: "Pe" },
  { name: "Paytm", color: "#00BAF2", letter: "Pt" },
  { name: "BHIM UPI", color: "#F47920", letter: "B" },
  { name: "WhatsApp Pay", color: "#25D366", letter: "W" },
  { name: "YONO SBI", color: "#2563EB", letter: "Y" },
];

export default function BookNow() {
  const [copied, setCopied] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const upiId = "9829013997@sbi";

  const handleCopy = () => {
    navigator.clipboard.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <Helmet>
        <title>Book Now | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Book your dream home at Wonder Mega City Alwar. Pay ₹51,000 booking amount via UPI and secure your unit today."
        />
      </Helmet>

      <BookingFormPopup externalOpen={formOpen} onClose={() => setFormOpen(false)} />

      <PageLayout
        title="Book Your Dream Home"
        hideBanner
      >
        <PageTransition>
          {/* ── Hero Banner ── */}
          <section className="bg-gradient-to-br from-amber-700 via-orange-600 to-amber-500 text-white py-10 px-4">
            <div className="container-custom text-center max-w-3xl mx-auto">
              <p className="text-amber-100 text-sm uppercase tracking-widest font-medium mb-2">
                Limited Units Available
              </p>
              <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
                सिर्फ ₹3,10,000/- के निवेश से पाए
              </h2>
              <p className="text-xl md:text-2xl font-semibold text-amber-100 mb-6">
                ₹17,000/- मासिक Assured Rent for 3 Years
              </p>
              <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur rounded-2xl px-6 py-3 border border-white/30">
                <BadgeIndianRupee className="w-6 h-6 text-yellow-300" />
                <span className="text-lg font-bold">Booking Amount: ₹51,000/-</span>
              </div>
            </div>
          </section>

          {/* ── Benefits Strip ── */}
          <section className="bg-amber-50 border-b border-amber-100 py-5 px-4">
            <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: TrendingUp, label: "Assured Rental Income", value: "₹17,000/mo" },
                { icon: ShieldCheck, label: "3-Year Guaranteed Rent", value: "36 Months" },
                { icon: BadgeIndianRupee, label: "Min. Investment", value: "₹3,10,000" },
                { icon: Smartphone, label: "Instant UPI Booking", value: "₹51,000" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1 p-3">
                  <Icon className="w-6 h-6 text-amber-600 mb-1" />
                  <span className="text-xs text-gray-500 font-medium">{label}</span>
                  <span className="text-base font-bold text-gray-800">{value}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ── Main Content ── */}
          <section className="section-padding bg-background px-4">
            <div className="container-custom max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-10 items-start">

                {/* ── QR Payment Card ── */}
                <Reveal direction="left" delay={0.1}>
                  <div className="rounded-3xl overflow-hidden shadow-2xl border border-amber-100">
                    {/* Card Header */}
                    <div className="bg-gradient-to-r from-blue-800 to-blue-900 text-white text-center py-5 px-6">
                      <div className="flex items-center justify-center gap-3 mb-1">
                        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                          <span className="text-blue-800 font-black text-xs">SBI</span>
                        </div>
                        <span className="text-xl font-black tracking-wide">SBI</span>
                      </div>
                      <p className="text-blue-200 text-xs font-medium tracking-widest uppercase">
                        Saagar Build Estate Private Limited
                      </p>
                    </div>

                    {/* Scan & Pay Label */}
                    <div className="bg-white text-center py-3 border-b border-gray-100">
                      <p className="text-2xl font-black text-gray-800 tracking-widest">SCAN &amp; PAY</p>
                    </div>

                    {/* QR Code */}
                    <div className="bg-white flex flex-col items-center px-8 py-6 gap-4">
                      <div className="border-4 border-gray-800 rounded-2xl p-2 shadow-inner w-full max-w-[260px]">
                        <img
                          src="/qr-code.png"
                          alt="SBI UPI QR Code — Saagar Build Estate"
                          className="w-full h-auto object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                            (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
                          }}
                        />
                        {/* Fallback if image not found */}
                        <div className="hidden w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs text-center p-4">
                          Place QR code image at<br /><strong>public/qr-code.png</strong>
                        </div>
                      </div>

                      {/* UPI ID */}
                      <div className="w-full bg-gray-50 rounded-xl border border-gray-200 px-4 py-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">UPI ID</p>
                          <p className="text-sm font-bold text-gray-800 font-mono">{upiId}</p>
                        </div>
                        <button
                          onClick={handleCopy}
                          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
                            copied
                              ? "bg-green-100 text-green-700"
                              : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                          }`}
                        >
                          {copied ? (
                            <><CheckCircle className="w-3.5 h-3.5" /> Copied!</>
                          ) : (
                            <><Copy className="w-3.5 h-3.5" /> Copy</>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Accepted Apps */}
                    <div className="bg-gray-50 border-t border-gray-100 px-6 py-4">
                      <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-medium mb-3">
                        Accepted via
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {paymentApps.map(({ name, color, letter }) => (
                          <div
                            key={name}
                            className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1 shadow-sm"
                          >
                            <span
                              className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-black flex-shrink-0"
                              style={{ backgroundColor: color }}
                            >
                              {letter}
                            </span>
                            <span className="text-xs text-gray-600 font-medium">{name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* ── Steps & CTA ── */}
                <Reveal direction="right" delay={0.2}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground font-serif mb-2">
                        How to Book in 3 Simple Steps
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        Complete your booking in minutes — no branch visit needed.
                      </p>
                    </div>

                    <ol className="space-y-4">
                      {[
                        {
                          step: "01",
                          title: "Fill Registration Form",
                          desc: "Submit your personal details in the registration form that opens on this page.",
                        },
                        {
                          step: "02",
                          title: "Pay ₹51,000 via UPI",
                          desc: "Scan the QR code with any UPI app — GPay, Paytm, PhonePe, BHIM — or use the UPI ID directly.",
                        },
                        {
                          step: "03",
                          title: "Receive Confirmation",
                          desc: "Our team will call you within 24 hours to confirm your booking and share next steps.",
                        },
                      ].map(({ step, title, desc }) => (
                        <li key={step} className="flex gap-4 items-start">
                          <span className="flex-shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-600 to-orange-500 text-white font-black text-sm flex items-center justify-center shadow-md shadow-amber-200">
                            {step}
                          </span>
                          <div>
                            <p className="font-bold text-foreground text-base">{title}</p>
                            <p className="text-sm text-muted-foreground mt-0.5">{desc}</p>
                          </div>
                        </li>
                      ))}
                    </ol>

                    <button
                      onClick={() => setFormOpen(true)}
                      className="w-full bg-gradient-to-r from-amber-700 via-orange-600 to-amber-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-amber-200 hover:opacity-90 active:scale-[0.99] transition-all text-base tracking-wide"
                    >
                      Fill Registration Form
                    </button>

                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-800 flex gap-3 items-start">
                      <ShieldCheck className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <p>
                        All payments are processed directly to{" "}
                        <strong>Saagar Build Estate Private Limited</strong> via SBI's secure UPI infrastructure. Your data and payment are fully protected.
                      </p>
                    </div>

                    {/* Contact fallback */}
                    <div className="text-center text-sm text-muted-foreground">
                      Need help?{" "}
                      <a
                        href="tel:9928054031"
                        className="text-amber-700 font-semibold hover:underline"
                      >
                        Call +91 99280 54031
                      </a>{" "}
                      or{" "}
                      <a
                        href="https://wa.me/919928054031"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 font-semibold hover:underline"
                      >
                        WhatsApp Us
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>
        </PageTransition>
      </PageLayout>
    </>
  );
}
