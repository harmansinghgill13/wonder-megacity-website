import PageLayout from "@/components/layout/PageLayout";
import familyImage from "@/assets/happy-family.jpg";
import { Helmet } from "react-helmet-async";

export default function BrandStory() {
  return (
    <>
      <Helmet>
        <title>Brand Story | Wonder Mega City Alwar</title>
        <meta
          name="description"
          content="Discover the journey of Wonder Mega City, a trusted real estate brand in Alwar, building affordable, high-quality homes with integrity and vision."
        />
      </Helmet>
      <PageLayout
        title="Brand Story"
        subtitle="Our journey of building dreams into reality"
        bannerBgImage="/construction.jpg"
      >
        <section className="section-padding bg-background">
          <div className="container-custom px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="/wonderkutumb.jpg"
                  alt="Happy Family at Wonder Mega City"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  We Are One Of The Best{" "}
                  <span className="text-orange-600 font-extrabold">
                    Real Estate Company{" "}
                  </span>
                  In Alwar NCR.
                </h2>

                <p className="text-muted-foreground mb-4">
                  Wonder group has grown to become one of the leading real
                  estate companies featuring luxury premium apartments and
                  commercial buildings. Saagar Build Estate takes immense pride
                  in its solid reputation and durable relationships built on
                  quality constructions, on-time delivery, performance, and
                  trust.
                </p>
                <p className="text-muted-foreground mb-4">
                  The group has been developing projects in different verticals
                  of real estate like residential, commercial, retail, office
                  spaces and hospitality.
                </p>
                <p className="text-muted-foreground">
                  We focus on your privacy, children's security and recreational
                  zones which are hassle-free for everyone. Each flat is
                  sensibly crafted to offer ample sunlight and excellent
                  ventilation. With Wonder Mega City, you can come home to
                  extensive amenities for limitless living with our clubhouse,
                  outdoor games, yoga lawn, landscaped podium gardens, banquets
                  halls and more.
                </p>
              </div>
            </div>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
