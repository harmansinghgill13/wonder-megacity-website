import PageLayout from "@/components/layout/PageLayout";
import { Gift, Building, Percent, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageTransition } from "@/components/animations/PageTransition";
import { Reveal } from "@/components/animations/Reveal";
import { StaggeredText } from "@/components/animations/StaggeredText";
import { Helmet } from "react-helmet-async";

const offers = [
  {
    icon: Percent,
    title: "Zero GST",
    description:
      "No GST applicable on selected units. Save big on your home purchase.",
    highlight: "Limited Time Benefit",
  },
  {
    icon: Gift,
    title: "Free Gifts on Site Visit",
    description:
      "Visit the site and receive exciting free gifts as a token of appreciation.",
    highlight: "Site Visit Offer",
  },
  {
    icon: Building,
    title: "Ready-to-Move Flats",
    description:
      "Move in immediately with ready-to-move flats available for select configurations.",
    highlight: "Immediate Possession",
  },
];

export default function Offers() {
  return (
    <>
      <Helmet>
        <title> Exciting Offers for Customers | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Explore modern amenities at Wonder Mega City Alwar including 24/7 security, power backup, green spaces and family-friendly facilities."
        />
      </Helmet>
      <PageLayout
        title="Special Offers"
        subtitle="Exclusive deals for our valued customers"
      >
        <PageTransition>
          <section className="section-padding bg-background">
            <div className="container-custom px-4">
              <div className="flex justify-center mb-8">
                <div className="overflow-hidden">
                  <StaggeredText
                    text="Exclusive Benefits For You"
                    className="text-3xl font-bold text-foreground"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {offers.map((offer, index) => (
                  <Reveal
                    key={offer.title}
                    delay={0.1 * index}
                    direction="up"
                    className="h-full"
                  >
                    <div className="card-elevated p-6 border-2 border-accent/20 h-full hover:border-accent transition-colors duration-300">
                      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                        <offer.icon className="w-7 h-7 text-accent" />
                      </div>
                      <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold mb-3">
                        {offer.highlight}
                      </span>
                      <h3 className="text-xl font-bold text-foreground mb-2">
                        {offer.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {offer.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal direction="up" delay={0.4} width="100%">
                <div className="text-center bg-primary/5 rounded-lg p-8">
                  <div className="mb-4 overflow-hidden flex justify-center">
                    <StaggeredText
                      text="Don't Miss These Offers!"
                      className="text-2xl font-bold text-foreground"
                      delay={0.5}
                    />
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Call us now to know more about current offers and
                    availability.
                  </p>
                  <Button variant="cta" size="xl" asChild>
                    <a
                      href="tel:9928054031"
                      className="flex items-center gap-2"
                    >
                      <Phone className="w-5 h-5" />
                      Call: 9928054031
                    </a>
                  </Button>
                </div>
              </Reveal>
            </div>
          </section>
        </PageTransition>
      </PageLayout>
    </>
  );
}
