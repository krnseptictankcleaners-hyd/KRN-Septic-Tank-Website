import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-chrome";
import {
  EmergencyCTA,
  FAQList,
  ProcessStory,
  SectionHeading,
  ServiceAreasBlock,
  ServicesGrid,
} from "@/components/site-sections";
import { business, services } from "@/lib/site-content";
import heroImage from "@/assets/krn-hero-tanker.webp.asset.json";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title: "Septic Tank Cleaning & Emptying in Hyderabad | KRN" },
      {
        name: "description",
        content:
          "Explore KRN septic tank cleaning, septic tank emptying and 24/7 emergency septic tank cleaning in Hyderabad and Turkayamjal.",
      },
      { property: "og:title", content: "Septic Tank Cleaning & Emptying in Hyderabad" },
      {
        property: "og:description",
        content: "KRN septic tank services for Hyderabad and Turkayamjal.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Septic Tank Cleaning & Emptying in Hyderabad" },
      {
        name: "twitter:description",
        content: "KRN septic tank services for Hyderabad and Turkayamjal.",
      },
      { name: "twitter:image", content: heroImage.url },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              provider: { "@type": "LocalBusiness", name: business.name },
              areaServed: business.areas.map((area) => ({ "@type": "Place", name: area })),
            },
          })),
        }),
      },
    ],
  }),
});

function ServicesPage() {
  return (
    <SiteFrame>
      <main id="main-content">
        <section className="page-intro">
          <div className="site-container page-intro__inner">
            <div className="page-intro__copy">
              <span className="eyebrow">Our Services</span>
              <h1>Septic tank cleaning, drain jetting, and urgent help.</h1>
              <p>
                Choose the cleaning service you need below, or call us directly to ask about your
                tank.
              </p>
            </div>
            <Button asChild size="lg" className="page-intro__action">
              <Link to="/contact">
                Book Cleaning <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>

        <section className="site-section site-section--soft">
          <div className="site-container">
            <SectionHeading
              eyebrow="Cleaning Packages"
              title="Pick the cleaning service you need."
              description="We serve Hyderabad and Turkayamjal, and we can check nearby areas when you call or message."
            />
            <ServicesGrid />
            <div className="services-coverage-embed">
              <ServiceAreasBlock />
            </div>
          </div>
        </section>

        <ProcessStory />

        <section className="site-section faq-section">
          <div className="site-container faq-section__grid">
            <SectionHeading
              eyebrow="Common Questions"
              title="Quick answers before you book."
              description="If you have a question about your area or tank size, call us directly."
            />
            <FAQList />
          </div>
        </section>

        <EmergencyCTA />
      </main>
    </SiteFrame>
  );
}
