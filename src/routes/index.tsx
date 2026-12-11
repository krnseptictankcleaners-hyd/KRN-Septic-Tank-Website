import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { useRef } from "react";

import { EASE_PREMIUM, MagneticCTA, Reveal } from "@/components/motion-primitives";
import { SiteFrame } from "@/components/site-chrome";
import {
  AssetImage,
  CustomerFeedbackInvite,
  EmergencyCTA,
  FAQList,
  FieldPhotoGallery,
  HeroMarqueeRibbon,
  ProcessStory,
  ReasonsGrid,
  SectionHeading,
  ServiceAreasBlock,
  ServicesGrid,
} from "@/components/site-sections";
import { Button } from "@/components/ui/button";
import krnHeroFleet from "@/assets/krn-hero-fleet.jpg";
import krnHeroCrew from "@/assets/krn-hero-crew.jpg";
import heroImage from "@/assets/krn-hero-tanker.webp.asset.json";
import krnTankerSite from "@/assets/krn-tanker-site.jpg";
import { blogPosts, business, frequentlyAskedQuestions } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Septic Tank Cleaning Hyderabad | KRN Septic Tank Cleaning Services" },
      {
        name: "description",
        content:
          "KRN provides septic tank cleaning and emptying in Hyderabad and Turkayamjal, with 24/7 emergency service. Call 9948422314.",
      },
      { property: "og:title", content: "Septic Tank Cleaning Hyderabad | KRN" },
      {
        property: "og:description",
        content:
          "Septic tank cleaning, emptying and 24/7 emergency service in Hyderabad and Turkayamjal.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroImage.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Septic Tank Cleaning Hyderabad | KRN" },
      {
        name: "twitter:description",
        content:
          "Septic tank cleaning, emptying and 24/7 emergency service in Hyderabad and Turkayamjal.",
      },
      { name: "twitter:image", content: heroImage.url },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "LocalBusiness",
              name: business.name,
              description:
                "Septic tank cleaning, septic tank emptying, and 24/7 emergency septic tank cleaning in Hyderabad and Turkayamjal.",
              image: heroImage.url,
              telephone: "+919948422314",
              hasMap: business.mapsHref,
              address: {
                "@type": "PostalAddress",
                streetAddress: "2-20/3, Raghavendra Nagar Colony, Patiguda",
                addressLocality: "Turkayamjal",
                addressRegion: "Telangana",
                postalCode: "501510",
                addressCountry: "IN",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday",
                  ],
                  opens: "00:00",
                  closes: "23:59",
                },
              ],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+919948422314",
                contactType: "customer service",
              },
              areaServed: business.areas.map((area) => ({ "@type": "Place", name: area })),
            },
            {
              "@type": "Service",
              name: "Septic tank cleaning and emptying",
              serviceType:
                "Septic tank cleaning, septic tank emptying, and emergency septic tank cleaning",
              provider: { "@type": "LocalBusiness", name: business.name },
              areaServed: business.areas.map((area) => ({ "@type": "Place", name: area })),
            },
            {
              "@type": "FAQPage",
              mainEntity: frequentlyAskedQuestions.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            },
          ],
        }),
      },
    ],
  }),
});

const LOCAL_HIGHLIGHTS = [
  {
    label: "Turkayamjal Office",
    value: "2-20/3, Raghavendra Nagar Colony, Patiguda",
  },
  {
    label: "Areas Covered",
    value: "Hyderabad, Turkayamjal & nearby colonies",
  },
  {
    label: "Service Timings",
    value: "Open 24/7 for regular and urgent calls",
  },
  {
    label: "Waste Disposal",
    value: "Carried in closed tankers to an authorized plant",
  },
] as const;

function HomePage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const bgParallaxScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <SiteFrame>
      <main id="main-content" className="site-main">
        {/* ============================================================
            CINEMATIC INDUSTRIAL HERO
            ============================================================ */}
        <section ref={heroRef} className="krn-hero" aria-labelledby="hero-title">
          <motion.div
            className="krn-hero__backdrop"
            initial={prefersReduced ? false : { scale: 1.03 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_PREMIUM }}
            {...(prefersReduced ? {} : { style: { y: bgParallaxY, scale: bgParallaxScale } })}
            aria-hidden="true"
          >
            <div className="krn-hero__reel">
              <img
                src={krnHeroFleet}
                alt="Clean KRN vacuum tanker parked on a Hyderabad residential street in morning light"
                className="krn-hero__photo krn-hero__photo--slide-a"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
              />
              <img
                src={krnHeroCrew}
                alt="KRN uniformed cleaning team checking the vacuum tanker suction pipe at a residential driveway"
                className="krn-hero__photo krn-hero__photo--slide-b"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="krn-hero__scrim" />
          </motion.div>

          <div className="site-container krn-hero__container">
            <div className="krn-hero__editorial">
              <div className="krn-hero__float krn-hero__float--1">
                <p className="krn-hero__intro">Introducing KRN Septic Tank Cleaners</p>
              </div>

              <div className="krn-hero__float krn-hero__float--2">
                <h1 id="hero-title" className="krn-hero__title">
                  Hyderabad&apos;s Best <em>septic tank cleaning</em> services
                </h1>
              </div>

              <div className="krn-hero__float krn-hero__float--3">
                <p className="krn-hero__lead">One call to your doorstep.</p>
              </div>

              <div className="krn-hero__float krn-hero__float--4 krn-hero__cta-row">
                <MagneticCTA strength={0.2}>
                  <Button asChild size="lg" variant="default">
                    <Link to="/contact">
                      Book Cleaning <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </MagneticCTA>

                <MagneticCTA strength={0.14}>
                  <Button asChild size="lg" variant="outline">
                    <a href={business.phoneHref}>
                      <Phone aria-hidden="true" /> Call {business.phoneDisplay}
                    </a>
                  </Button>
                </MagneticCTA>
              </div>
            </div>
          </div>
        </section>

        <HeroMarqueeRibbon />

        {/* ============================================================
            WHO WE ARE — LOCAL HYDERABAD TEAM
            ============================================================ */}
        <section className="site-section home-about-v2">
          <div className="site-container home-about-v2__grid">
            <div className="home-about-v2__copy">
              <SectionHeading
                eyebrow="Who We Are"
                title="Local septic tank cleaners you can call anytime."
                description="Based in Turkayamjal, our team serves houses, apartments, hotels, and commercial buildings across Hyderabad with clean tankers, honest prices, and timely visits."
              />

              <div className="local-facts-grid">
                {LOCAL_HIGHLIGHTS.map((fact) => (
                  <div key={fact.label} className="local-facts-grid__item">
                    <strong>{fact.label}</strong>
                    <span>{fact.value}</span>
                  </div>
                ))}
              </div>

              <div className="home-about-v2__actions">
                <Button asChild variant="secondary">
                  <Link to="/about">
                    Read our story <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <a href="#removal-process" className="inline-process-link">
                  See how we work <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>

            <Reveal className="home-about-v2__visual" delay={0.1}>
              <div className="home-about-v2__frame">
                <AssetImage
                  src={krnTankerSite}
                  alt="KRN yellow cleaning tanker parked at a house with suction pipe connected"
                  className="home-about-v2__photo"
                  objectPosition="center 40%"
                  loading="eager"
                />
              </div>
              <div className="home-about-v2__badge">
                <div>
                  <strong>KRN Suction Tanker</strong>
                  <span>Powerful suction machine and cleaning pipes</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============================================================
            SERVICES PACKAGE GRID — 6 EVERYDAY SERVICES + WHATSAPP BOOKING
            ============================================================ */}
        <section className="site-section site-section--surface">
          <div className="site-container">
            <div className="section-heading-row">
              <SectionHeading
                eyebrow="Our Services"
                title="Clear prices and easy WhatsApp booking."
                description="Pick the cleaning service you need—from home tanks to basement pumping—and message us on WhatsApp to book."
              />
              <Button asChild variant="outline" className="section-heading-row__action">
                <Link to="/services">
                  See all services <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ServicesGrid />
            <div className="services-coverage-embed">
              <ServiceAreasBlock />
            </div>
          </div>
        </section>

        {/* ============================================================
            FIVE-STEP CLEANING PROCESS
            ============================================================ */}
        <ProcessStory />

        {/* ============================================================
            WHY CHOOSE KRN
            ============================================================ */}
        <section className="site-section site-section--navy">
          <div className="site-container">
            <div className="section-heading-row">
              <SectionHeading
                eyebrow="Why Choose Us"
                title="Reliable Service from your first call to safe disposal."
              />
              <Button asChild variant="default" className="section-heading-row__action">
                <Link to="/contact">
                  Book Cleaning <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ReasonsGrid />
          </div>
        </section>

        {/* ============================================================
            FIELD GALLERY
            ============================================================ */}
        <section className="site-section">
          <div className="site-container">
            <div className="section-heading-row">
              <SectionHeading
                eyebrow="Our Work"
                title="Our cleaning tanker and trained local team."
                description="Real photos from our daily work at homes, apartments, and commercial sites."
              />
              <Button asChild variant="outline" className="section-heading-row__action">
                <Link to="/about">
                  See more photos <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <FieldPhotoGallery compact />
          </div>
        </section>

        {/* ============================================================
            FREQUENTLY ASKED QUESTIONS
            ============================================================ */}
        <section className="site-section site-section--surface faq-section">
          <div className="site-container faq-section__grid">
            <div className="faq-section__intro">
              <SectionHeading
                eyebrow="Common Questions"
                title="Quick answers before you book."
                description="Helpful details on timings, pipes, urgent calls, and safe waste disposal."
              />
              <Button asChild variant="outline">
                <Link to="/contact">
                  Ask us directly <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <FAQList />
          </div>
        </section>

        {/* ============================================================
            CUSTOMER FEEDBACK STRIP
            ============================================================ */}
        <section className="site-section site-section--tight">
          <div className="site-container">
            <CustomerFeedbackInvite />
          </div>
        </section>

        {/* ============================================================
            HELPFUL GUIDES / BLOG
            ============================================================ */}
        <section className="site-section site-section--surface blog-preview">
          <div className="site-container">
            <div className="section-heading-row">
              <SectionHeading
                eyebrow="Helpful Guides"
                title="Simple tips before your cleaning visit."
              />
              <Button asChild variant="link" className="section-heading-row__action">
                <Link to="/blog">
                  Read all guides <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="blog-editorial-grid">
              {blogPosts.map((post, idx) => (
                <Reveal key={post.slug} delay={idx * 0.08} y={14}>
                  <Link
                    className="blog-editorial-row"
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                  >
                    <div className="blog-editorial-row__meta">
                      <span>0{idx + 1}</span>
                      <span>{post.category}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <span className="blog-editorial-row__link">
                      Read guide <ArrowUpRight aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <EmergencyCTA />
      </main>
    </SiteFrame>
  );
}
