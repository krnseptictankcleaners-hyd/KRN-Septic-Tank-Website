import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { SiteFrame } from "@/components/site-chrome";
import { CoveragePanel, PageIntro } from "@/components/site-sections";
import { business } from "@/lib/site-content";
import type { EnquiryInput } from "@/lib/enquiry-schema";
import heroImage from "@/assets/krn-hero-tanker.webp.asset.json";

const VALID_SERVICES = new Set<NonNullable<EnquiryInput["service"]>>([
  "Septic tank cleaning",
  "Septic tank emptying",
  "Emergency septic tank cleaning",
  "Not sure yet",
]);

function parseServiceParam(value: unknown): EnquiryInput["service"] | undefined {
  if (
    typeof value === "string" &&
    VALID_SERVICES.has(value as NonNullable<EnquiryInput["service"]>)
  ) {
    return value as NonNullable<EnquiryInput["service"]>;
  }
  return undefined;
}

export const Route = createFileRoute("/contact")({
  validateSearch: (
    search: Record<string, unknown>,
  ): { service?: EnquiryInput["service"] | undefined } => ({
    service: parseServiceParam(search["service"]),
  }),
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Book Septic Tank Cleaning in Hyderabad | Contact KRN" },
      {
        name: "description",
        content:
          "Contact KRN for septic tank cleaning, emptying and 24/7 emergency service in Hyderabad and Turkayamjal. Call or WhatsApp 9948422314.",
      },
      { property: "og:title", content: "Contact KRN Septic Tank Cleaning Services" },
      {
        property: "og:description",
        content: "Send a service enquiry to KRN or call for emergency septic tank cleaning.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact KRN Septic Tank Cleaning Services" },
      {
        name: "twitter:description",
        content: "Send a service enquiry to KRN or call for emergency septic tank cleaning.",
      },
      { name: "twitter:image", content: heroImage.url },
    ],
  }),
});

function ContactPage() {
  const { service } = Route.useSearch();

  return (
    <SiteFrame>
      <main id="main-content">
        <PageIntro
          eyebrow="Contact Us"
          title="Call us to book a cleaning service."
          description="Share your area and cleaning details using the form below. For urgent help, call or WhatsApp us anytime."
        />

        <section className="site-section contact-section">
          <div className="site-container contact-section__grid">
            <aside className="contact-details">
              <span className="eyebrow">Call or Message</span>
              <h2>Need septic tank cleaning?</h2>
              <p>Call or WhatsApp us with your area name and what work you need.</p>
              <a className="contact-details__phone" href={business.phoneHref}>
                <span>
                  <Phone aria-hidden="true" />
                </span>
                <span>
                  <small>Call Us</small>
                  {business.phoneDisplay}
                </span>
              </a>
              <Button asChild variant="default" size="lg" className="contact-whatsapp-btn">
                <a href={business.whatsappHref} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" /> WhatsApp Us
                </a>
              </Button>
              <div className="contact-details__hours">
                <span className="contact-details__icon">
                  <MapPin aria-hidden="true" />
                </span>
                <div>
                  <span className="eyebrow">Office Address</span>
                  <address>
                    {business.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </address>
                  <a href={business.mapsHref} target="_blank" rel="noreferrer">
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <p className="contact-details__emergency">
                Emergency Septic Tank Cleaning is open 24/7.
              </p>
            </aside>
            <EnquiryForm defaultService={service} />
          </div>
        </section>

        <section className="site-section site-section--soft">
          <div className="site-container">
            <CoveragePanel />
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
