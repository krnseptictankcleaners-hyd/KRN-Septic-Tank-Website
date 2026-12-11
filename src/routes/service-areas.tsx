import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-chrome";
import { CoveragePanel, EmergencyCTA, PageIntro, SectionHeading } from "@/components/site-sections";
import heroImage from "@/assets/krn-hero-tanker.webp.asset.json";

export const Route = createFileRoute("/service-areas")({
  component: ServiceAreasPage,
  head: () => ({
    meta: [
      { title: "Hyderabad & Turkayamjal Service Areas | KRN" },
      {
        name: "description",
        content:
          "KRN serves Hyderabad and Turkayamjal from its business address in Turkayamjal, Telangana. Ask about other nearby locations.",
      },
      { property: "og:title", content: "KRN Service Areas — Hyderabad & Turkayamjal" },
      {
        property: "og:description",
        content:
          "Check septic tank cleaning availability in Hyderabad, Turkayamjal and other nearby locations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "KRN Service Areas — Hyderabad & Turkayamjal" },
      {
        name: "twitter:description",
        content:
          "Check septic tank cleaning availability in Hyderabad, Turkayamjal and other nearby locations.",
      },
      { name: "twitter:image", content: heroImage.url },
    ],
  }),
});

function ServiceAreasPage() {
  return (
    <SiteFrame>
      <main id="main-content">
        <PageIntro
          eyebrow="Areas We Cover"
          title="Septic tank cleaning in Hyderabad and Turkayamjal."
          description="We provide septic tank cleaning in Hyderabad and nearby areas from our office in Turkayamjal."
        />
        <section className="site-section">
          <div className="site-container">
            <SectionHeading
              eyebrow="Turkayamjal Office"
              title="Where we are based in Turkayamjal."
              description="Find our address on the map or call us to check if we serve your area."
            />
            <CoveragePanel />
            <div className="area-notes-grid">
              <div className="area-note">
                <span className="area-note__number">01</span>
                <div>
                  <h3>Turkayamjal</h3>
                  <p>
                    Our office is in Raghavendra Nagar Colony, Patiguda, Turkayamjal, Telangana
                    501510.
                  </p>
                </div>
              </div>
              <div className="area-note">
                <span className="area-note__number">02</span>
                <div>
                  <h3>Hyderabad</h3>
                  <p>
                    Regular cleaning, tank emptying, and 24/7 Emergency Septic Tank Cleaning across
                    Hyderabad.
                  </p>
                </div>
              </div>
              <div className="area-note">
                <span className="area-note__number">03</span>
                <div>
                  <h3>Nearby Areas</h3>
                  <p>
                    We also visit nearby colonies. Tell us your area name so we can confirm right
                    away.
                  </p>
                </div>
              </div>
            </div>
            <div className="area-notes-cta">
              <Button asChild variant="secondary">
                <Link to="/contact">
                  Check if we cover your area <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
        <EmergencyCTA />
      </main>
    </SiteFrame>
  );
}
