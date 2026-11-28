import PageLayout from "@/components/layout/PageLayout";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { PageTransition } from "@/components/animations/PageTransition";
import { Reveal } from "@/components/animations/Reveal";
import { StaggeredText } from "@/components/animations/StaggeredText";
import { Helmet } from "react-helmet-async";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Details | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Contact Wonder Mega City Alwar for bookings, site visits and pricing details. Call or WhatsApp our team today."
        />
        <meta
          name="keywords"
          content="Contact Wonder Mega City, Site visit Alwar, Book flat in Alwar, Wonder Mega City address, Phone number, Email, Sales team, Real estate office Alwar, Buy property Alwar"
        />
      </Helmet>
      <PageLayout
        title="Contact Us"
        subtitle="Get in touch with our team for enquiries and bookings"
      >
        <PageTransition>
          {/* ================= CONTACT INFO ================= */}
          <section className="section-padding bg-background">
            <div className="container-custom px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Office Info */}
                <div>
                  <div className="mb-6 overflow-hidden">
                    <StaggeredText
                      text="Visit Our Office"
                      className="text-3xl font-bold text-foreground"
                    />
                  </div>

                  <Reveal direction="left" delay={0.2} width="100%">
                    <div className="card-elevated p-6 mb-6 space-y-4">
                      <h3 className="text-xl font-semibold">
                        Wonder Mega City
                      </h3>

                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary mt-1" />
                        <p className="text-muted-foreground">
                          Office No. 315, Wonder Mall, Company Bagh Road, Alwar
                          – 301001, Rajasthan
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-primary" />
                        <a
                          href="tel:9928054031"
                          className="text-primary font-medium hover:underline"
                        >
                          +91-9928054031
                        </a>
                      </div>

                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-primary" />
                        <a
                          href="mailto:saagarbuildestate@gmail.com"
                          className="text-primary font-medium hover:underline"
                        >
                          saagarbuildestate@gmail.com
                        </a>
                      </div>
                    </div>
                  </Reveal>

                  {/* Opening Hours */}
                  <Reveal direction="left" delay={0.4} width="100%">
                    <div className="card-elevated p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Clock className="w-5 h-5 text-primary" />
                        <h3 className="text-lg font-semibold">Opening Hours</h3>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">
                            Monday – Sunday
                          </span>
                          <span className="font-medium">
                            10:00 am – 06:00 pm
                          </span>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Right: CTA */}
                <div className="text-center lg:text-left">
                  <div className="mb-4 overflow-hidden">
                    <StaggeredText
                      text="Ready to Book Your Dream Home?"
                      className="text-3xl font-bold text-foreground"
                    />
                  </div>

                  <Reveal direction="right" delay={0.3}>
                    <p className="text-muted-foreground mb-8 max-w-md">
                      Speak directly with our sales team to schedule a site
                      visit or get detailed information about available units.
                    </p>

                    <Button variant="cta" size="xl" asChild>
                      <a
                        href="tel:9928054031"
                        className="inline-flex items-center gap-2"
                      >
                        <Phone className="w-5 h-5" />
                        Call Now
                      </a>
                    </Button>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>

          {/* ================= MAP SECTION ================= */}
          <section className="section-padding bg-muted/30">
            <div className="container-custom px-4">
              <div className="text-center mb-8">
                <div className="mb-2 overflow-hidden flex justify-center">
                  <StaggeredText
                    text="Find Us on the Map"
                    className="text-3xl font-bold text-foreground"
                  />
                </div>
                <Reveal direction="up" delay={0.2} width="100%">
                  <p className="text-muted-foreground">
                    Easily locate Wonder Mega City and plan your visit
                  </p>
                </Reveal>
              </div>

              <Reveal direction="up" delay={0.4} width="100%">
                <div className="relative overflow-hidden rounded-2xl border border-border/50 shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.525888865035!2d76.6454467!3d27.577220999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3972976e57f728dd%3A0x13246eb14ec1fb7e!2sWonder%20Mega%20City!5e0!3m2!1sen!2sin!4v1766137042209!5m2!1sen!2sin"
                    className="w-full h-[360px] md:h-[420px] grayscale-[20%] hover:grayscale-0 transition"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  {/* Open in Maps */}
                  <a
                    href="https://maps.google.com/?q=Wonder+Mega+City+Alwar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold shadow hover:scale-105 transition"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </Reveal>
            </div>
          </section>
        </PageTransition>
      </PageLayout>
    </>
  );
}
