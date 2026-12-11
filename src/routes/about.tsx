import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock3, MapPin, Truck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-chrome";
import {
  EmergencyCTA,
  FieldPhotoGallery,
  PageIntro,
  SectionHeading,
} from "@/components/site-sections";
import { business } from "@/lib/site-content";
import heroImage from "@/assets/krn-hero-tanker.webp.asset.json";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About KRN Septic Tank Cleaning Services | Hyderabad" },
      {
        name: "description",
        content:
          "Meet KRN Septic Tank Cleaning Services, serving Hyderabad and Turkayamjal with septic tank cleaning, emptying and 24/7 emergency service.",
      },
      { property: "og:title", content: "About KRN Septic Tank Cleaning Services" },
      {
        property: "og:description",
        content: "Septic tank cleaning and emptying for Hyderabad and Turkayamjal.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About KRN Septic Tank Cleaning Services" },
      {
        name: "twitter:description",
        content: "Septic tank cleaning and emptying for Hyderabad and Turkayamjal.",
      },
      { name: "twitter:image", content: heroImage.url },
    ],
  }),
});

function AboutPage() {
  return (
    <SiteFrame>
      <main id="main-content">
        <PageIntro
          eyebrow="Who We Are"
          title="Local septic tank cleaning for Hyderabad and Turkayamjal."
          description="We clean septic tanks and remove waste safely for homes, apartments, and businesses in 5 simple steps."
        />

        <section className="site-section">
          <div className="site-container about-story">
            <div className="about-story__copy">
              <SectionHeading
                eyebrow="Who We Are"
                title="Clean, honest work you can count on."
                description="Tell us your area and what cleaning work you need. We also cover nearby areas around Hyderabad and Turkayamjal."
              />
              <p>
                We provide septic tank cleaning and tank emptying across Hyderabad and Turkayamjal.
                Emergency Septic Tank Cleaning is open 24/7.
              </p>
              <Button asChild variant="secondary">
                <Link to="/contact">
                  Contact Us <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="about-story__facts">
              <div>
                <MapPin aria-hidden="true" />
                <span>Areas We Serve</span>
                <strong>{business.areas.join(" · ")}</strong>
              </div>
              <div>
                <Clock3 aria-hidden="true" />
                <span>Working Hours</span>
                <strong>Open 24/7</strong>
              </div>
              <div>
                <Truck aria-hidden="true" />
                <span>Our Cleaning Vehicle</span>
                <strong>Powerful suction machine and cleaning pipes</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="site-section site-section--soft">
          <div className="site-container">
            <SectionHeading
              eyebrow="Our Work"
              title="Our team and cleaning tankers at work."
              description="Real photos from our cleaning jobs across Hyderabad and Turkayamjal."
            />
            <FieldPhotoGallery />
          </div>
        </section>

        <EmergencyCTA />
      </main>
    </SiteFrame>
  );
}
