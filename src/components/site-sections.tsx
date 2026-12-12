import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { MagneticCTA, Reveal } from "@/components/motion-primitives";
import { ProcessIsometricScene } from "@/components/process-isometric-scene";
import krnTankerSite from "@/assets/krn-tanker-site.jpg";
import krnFieldTeam from "@/assets/krn-field-team.jpg";
import krnTankWork from "@/assets/krn-tank-work.jpg";
import krnDayTeam from "@/assets/krn-day-team.jpg";
import krnSuctionService from "@/assets/krn-suction-service.jpg";
import krnLocationYard from "@/assets/krn-location-yard.jpg";
import krnServiceSeptic from "@/assets/krn-service-septic.jpg";
import krnServiceJetting from "@/assets/krn-service-jetting.jpg";
import krnServiceStp from "@/assets/krn-service-stp.jpg";
import krnServiceGrease from "@/assets/krn-service-grease.jpg";
import krnServicePortable from "@/assets/krn-service-portable.jpg";
import krnBasementDrainage from "@/assets/krn-basement-drainage.jpg";
import {
  buildWhatsappBookingHref,
  business,
  frequentlyAskedQuestions,
  processSteps,
  reasons,
  services,
  type ServiceImageKey,
} from "@/lib/site-content";

const SERVICE_IMAGES: Record<
  ServiceImageKey,
  { src: string; alt: string; objectPosition: string }
> = {
  "tanker-site": {
    src: krnServiceSeptic,
    alt: "KRN vacuum septic cleaning tanker with green suction hoses at a property gate",
    objectPosition: "center 62%",
  },
  "suction-service": {
    src: krnServiceJetting,
    alt: "High-pressure drainage jetting truck and crew clearing a blocked sewer manhole",
    objectPosition: "center 55%",
  },
  "tank-work": {
    src: krnServiceStp,
    alt: "KRN industrial vacuum tanker positioned at a large plant treatment tank facility",
    objectPosition: "center 58%",
  },
  "hero-cinematic": {
    src: krnServiceGrease,
    alt: "KRN commercial suction tanker parked neatly beside a plant kitchen and industrial facility",
    objectPosition: "center 60%",
  },
  "day-team": {
    src: krnServicePortable,
    alt: "KRN field crew in safety helmets and vests working at a construction and labour camp site",
    objectPosition: "center 54%",
  },
  "field-team": {
    src: krnFieldTeam,
    alt: "KRN crew wearing safety gear at site",
    objectPosition: "center 22%",
  },
  "basement-drainage": {
    src: krnBasementDrainage,
    alt: "KRN crew in helmets and vests clearing grated side drains and sump channels",
    objectPosition: "center 42%",
  },
};

const HERO_MARQUEE_ITEMS = [
  "24/7 Emergency Septic Tank Cleaning in Hyderabad & Turkayamjal",
  "Fast Tanker Arrival · Call 9948422314",
  "Clear Prices Starting from ₹2,000 (3,000L) & ₹2,500 (7,000L)",
  "Cleaning for Homes, Apartments, Hotels & Offices",
  "Clean Tank Pumping and Safe Waste Disposal",
] as const;

export function HeroMarqueeRibbon() {
  return (
    <div className="krn-marquee" aria-label="Service highlights">
      <div className="krn-marquee__track">
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            className="krn-marquee__group"
            aria-hidden={copyIdx === 1 ? true : undefined}
          >
            {HERO_MARQUEE_ITEMS.map((text) => (
              <span key={`${copyIdx}-${text}`} className="krn-marquee__item">
                <span>{text}</span>
                <span className="krn-marquee__rule" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string | undefined;
  align?: "left" | "center" | undefined;
}) {
  return (
    <Reveal className={`section-heading${align === "center" ? " section-heading--center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </Reveal>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="site-container page-intro__inner">
        <div className="page-intro__copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="page-intro__meta" aria-label="Working hours and areas we serve">
          <span>
            <MapPin aria-hidden="true" /> Hyderabad &amp; Turkayamjal
          </span>
          <span>Open 24/7 for Urgent Calls</span>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid({ compact = false }: { compact?: boolean | undefined }) {
  return (
    <div className={`services-ledger-v2${compact ? " services-ledger-v2--compact" : ""}`}>
      {services.map((service, index) => {
        const photo = SERVICE_IMAGES[service.imageKey];
        const whatsappUrl = buildWhatsappBookingHref(service.whatsappMessage);

        return (
          <Reveal
            key={service.id}
            delay={index * 0.04}
            y={14}
            className="service-row-card"
            {...(!compact ? { id: service.id } : {})}
          >
            <div className="service-row-card__media">
              <AssetImage
                src={photo.src}
                alt={photo.alt}
                objectPosition={photo.objectPosition}
                loading="eager"
                className="service-row-card__img"
              />
              <span className="service-row-card__num-pill">{service.number}</span>
            </div>

            <div className="service-row-card__main">
              <div className="service-row-card__heading">
                <span className="service-row-card__tag">{service.badge}</span>
                <h3 className="service-row-card__title">{service.title}</h3>
                <p className="service-row-card__desc">{service.description}</p>
              </div>

              <ul className="service-row-card__bullets">
                {service.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-row-card__cta">
              <div className="service-row-card__price">
                <small>Rate</small>
                <strong>{service.priceTag}</strong>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="service-row-card__whatsapp"
              >
                <MessageCircle aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export function ReasonsGrid() {
  return (
    <div className="reasons-pillars">
      {reasons.map((reason, index) => (
        <Reveal key={reason.title} delay={index * 0.08} y={16} className="reasons-pillars__col">
          <div className="reasons-pillars__header">
            <span className="reasons-pillars__index">0{index + 1}</span>
            <span className="reasons-pillars__rule" aria-hidden="true" />
          </div>
          <h3>{reason.title}</h3>
          <p>{reason.description}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function ProcessStory() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const manualLockUntilRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    let rafId = 0;

    const computeStage = () => {
      rafId = 0;
      if (Date.now() < manualLockUntilRef.current) return;
      const el = trackRef.current;
      if (!el || typeof window === "undefined") return;
      const rect = el.getBoundingClientRect();
      if (rect.height === 0 || el.offsetHeight <= 10) return;

      const pinTop = window.innerWidth <= 960 ? 96 : 104;
      const startLine = pinTop + 120;
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight + startLine);
      const passed = startLine - rect.top;

      if (passed <= 0) {
        setActiveStage((prev) => (prev === 0 ? prev : 0));
        return;
      }

      const progress = Math.min(0.999, passed / totalScrollable);
      const nextStage = Math.min(
        processSteps.length - 1,
        Math.max(0, Math.floor(progress * processSteps.length)),
      );
      setActiveStage((prev) => (prev === nextStage ? prev : nextStage));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeStage);
    };

    computeStage();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const handleStageSelect = (index: number) => {
    const bounded = Math.min(processSteps.length - 1, Math.max(0, index));
    manualLockUntilRef.current = Date.now() + 750;
    setActiveStage(bounded);
    const el = trackRef.current;
    if (!el || typeof window === "undefined") return;

    const pinTop = window.innerWidth <= 960 ? 96 : 104;
    const startLine = pinTop + 120;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const startScroll = docTop - startLine;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight + startLine);
    const targetProgress = (bounded + 0.35) / processSteps.length;
    window.scrollTo({
      top: Math.max(0, startScroll + scrollable * targetProgress),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const active = processSteps[activeStage] ?? processSteps[0]!;
  const ActiveIcon = active.icon;
  const stageNumber = `0${activeStage + 1}`;
  const progressRatio = activeStage / (processSteps.length - 1);

  return (
    <section id="removal-process" className="process-iso" aria-labelledby="process-section-title">
      {/* A. Section Introduction */}
      <div className="site-container process-iso__intro">
        <span className="process-iso__eyebrow">HOW IT WORKS</span>
        <h2 id="process-section-title">How Our Septic Tank Cleaning Service Works</h2>
        <p>
          From your first call to a clean septic tank, we make the process simple and hassle-free.
        </p>
      </div>

      {/* B + C + D. Sticky Scroll-Driven Experience */}
      <div ref={trackRef} className="process-iso__track">
        <div className="process-iso__sticky">
          <div className="site-container process-iso__container">
            {/* B. Interactive 5-Step Progress Navigation */}
            <nav className="process-iso__stepper" aria-label="Five septic cleaning stages">
              <div className="process-iso__stepper-track" aria-hidden="true">
                <div
                  className="process-iso__stepper-fill"
                  style={{ transform: `scaleX(${progressRatio})` }}
                />
              </div>

              {processSteps.map((step, index) => {
                const isActive = index === activeStage;
                const isComplete = index < activeStage;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => handleStageSelect(index)}
                    aria-current={isActive ? "step" : undefined}
                    className={`process-iso__step-btn${isActive ? " is-active" : ""}${
                      isComplete ? " is-complete" : ""
                    }`}
                  >
                    <span className="process-iso__step-dot">
                      {isComplete ? <Check aria-hidden="true" /> : `0${index + 1}`}
                    </span>
                    <span className="process-iso__step-label">{step.title}</span>
                  </button>
                );
              })}
            </nav>

            {/* C + D. Centered Main Visualisation & Active Stage Information */}
            <div className="process-iso__main">
              <div className="process-iso__active-card">
                <motion.div
                  key={activeStage}
                  initial={prefersReduced ? false : { opacity: 0.7, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="process-iso__active-top">
                    <span className="process-iso__stage-num">{stageNumber}</span>
                    <span className="process-iso__stage-pill">Step {stageNumber} of 05</span>
                  </div>

                  <div className="process-iso__active-heading">
                    <span className="process-iso__active-icon" aria-hidden="true">
                      <ActiveIcon />
                    </span>
                    <h3>{active.title}</h3>
                  </div>

                  <p className="process-iso__active-desc">{active.description}</p>
                </motion.div>

                <div className="process-iso__stage-actions">
                  <button
                    type="button"
                    className="process-iso__nav-btn"
                    onClick={() => handleStageSelect(Math.max(0, activeStage - 1))}
                    disabled={activeStage === 0}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="process-iso__nav-btn process-iso__nav-btn--next"
                    onClick={() =>
                      handleStageSelect(Math.min(processSteps.length - 1, activeStage + 1))
                    }
                    disabled={activeStage === processSteps.length - 1}
                  >
                    Next Step
                  </button>
                </div>
              </div>

              <div className="process-iso__canvas">
                <ProcessIsometricScene activeStage={activeStage} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQList() {
  return (
    <div className="faq-ledger">
      {frequentlyAskedQuestions.map((item, index) => (
        <details className="faq-ledger__item" key={item.question} open={index === 0}>
          <summary>
            <span className="faq-ledger__num">0{index + 1}</span>
            <span className="faq-ledger__question">{item.question}</span>
            <span className="faq-ledger__toggle" aria-hidden="true">
              <Plus />
            </span>
          </summary>
          <div className="faq-ledger__answer">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

export function AssetImage({
  src,
  alt,
  className,
  fallbackLabel,
  fallbackSrc,
  hideOnFallback = false,
  objectPosition,
  loading = "eager",
  decoding = "async",
  fetchPriority,
}: {
  src: string;
  alt: string;
  className?: string | undefined;
  fallbackLabel?: string | undefined;
  fallbackSrc?: string | undefined;
  hideOnFallback?: boolean | undefined;
  objectPosition?: string | undefined;
  loading?: "eager" | "lazy" | undefined;
  decoding?: "async" | "sync" | "auto" | undefined;
  fetchPriority?: "high" | "low" | "auto" | undefined;
}) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setActiveSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    if (hideOnFallback) return null;
    return (
      <div className={`asset-fallback ${className ?? ""}`} role="img" aria-label={alt}>
        <div className="asset-fallback__inner">
          <Truck aria-hidden="true" />
          <span>{fallbackLabel ?? "KRN Septic Tank Cleaning"}</span>
        </div>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={activeSrc}
      alt={alt}
      data-fallback={fallbackSrc && activeSrc === fallbackSrc ? "true" : undefined}
      style={objectPosition ? { objectPosition } : undefined}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={() => {
        if (fallbackSrc && activeSrc !== fallbackSrc) {
          setActiveSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}

export function FieldPhotoGallery({ compact = false }: { compact?: boolean | undefined }) {
  const photos = [
    {
      src: krnTankerSite,
      alt: "KRN cleaning tanker parked at a house with suction pipe connected",
      label: "Our Cleaning Vehicle",
      caption: "Tanker working at a customer site in Hyderabad",
      objectPosition: "center 24%",
    },
    {
      src: krnSuctionService,
      alt: "KRN worker putting the suction pipe cleanly into the septic tank",
      label: "Waste Removal",
      caption: "Clean pipe setup right into the tank",
      objectPosition: "center 32%",
    },
    {
      src: krnFieldTeam,
      alt: "Five-member KRN trained crew wearing safety helmets, reflective jackets, gloves, and boots",
      label: "Trained Team",
      caption: "Workers wearing safety gear on the job",
      objectPosition: "center 35%",
    },
    {
      src: krnTankWork,
      alt: "KRN worker with ladder and pipe cleaning a deep septic tank",
      label: "Deep Tank Cleaning",
      caption: "Clearing thick sludge from deep tanks",
      objectPosition: "center 35%",
    },
    {
      src: krnDayTeam,
      alt: "KRN team standing beside the cleaning tanker ready to leave",
      label: "Day & Night Service",
      caption: "Ready 24/7 for urgent cleaning calls",
      objectPosition: "center 20%",
    },
  ];

  const items = compact ? photos.slice(0, 4) : photos;

  return (
    <div className={`editorial-gallery${compact ? " editorial-gallery--compact" : ""}`}>
      {items.map((photo, index) => (
        <Reveal
          key={photo.label}
          delay={index * 0.06}
          y={16}
          className={`editorial-gallery__item${index === 0 ? " is-lead" : ""}`}
        >
          <AssetImage
            src={photo.src}
            alt={photo.alt}
            objectPosition={photo.objectPosition}
            loading="eager"
          />
          <div className="editorial-gallery__overlay">
            <span className="editorial-gallery__tag">{photo.label}</span>
            <span className="editorial-gallery__caption">{photo.caption}</span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CoveragePanel() {
  const coverageRows = [
    {
      area: "Hyderabad",
      status: "All City Zones",
      detail: "Cleaning for houses, apartments, shops, and commercial buildings across Hyderabad.",
    },
    {
      area: "Turkayamjal",
      status: "Main Office",
      detail: "2-20/3, Raghavendra Nagar Colony, Patiguda, Turkayamjal, Telangana 501510.",
    },
    {
      area: "Nearby Areas",
      status: "On Request",
      detail: "Share your landmark on call or WhatsApp to confirm same-day tanker arrival.",
    },
  ];

  return (
    <div className="coverage-split">
      <Reveal className="coverage-base-panel">
        <div className="coverage-base-panel__media">
          <img
            src={krnLocationYard}
            alt="KRN Septic Tank Cleaning tanker parked at our Turkayamjal office"
            className="coverage-base-panel__photo"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="coverage-base-panel__content">
          <div className="coverage-base-panel__head">
            <span className="eyebrow">Turkayamjal Office</span>
            <h3>Turkayamjal, Hyderabad</h3>
          </div>
          <address className="coverage-base-panel__address">
            {business.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <div className="coverage-base-panel__actions">
            <Button asChild variant="secondary">
              <a href={business.mapsHref} target="_blank" rel="noreferrer">
                Open in Maps <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" /> {business.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </Reveal>

      <div className="coverage-matrix">
        {coverageRows.map((row, idx) => (
          <Reveal key={row.area} delay={idx * 0.07} y={14} className="coverage-matrix__row">
            <div className="coverage-matrix__top">
              <strong>{row.area}</strong>
              <span className="coverage-matrix__badge">{row.status}</span>
            </div>
            <p>{row.detail}</p>
          </Reveal>
        ))}
        <div className="coverage-matrix__footer">
          <Link to="/contact" className="coverage-matrix__cta">
            Check if we cover your area <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ServiceAreasBlock({ showHeading = true }: { showHeading?: boolean | undefined }) {
  return (
    <div className="service-areas-block">
      {showHeading ? (
        <SectionHeading
          eyebrow="Areas We Cover"
          title="Serving Hyderabad and Turkayamjal."
          description="We provide septic tank cleaning in Hyderabad, Turkayamjal, and nearby areas. Call us to check your locality."
        />
      ) : null}

      <CoveragePanel />

      <div className="area-notes-grid">
        <div className="area-note">
          <span className="area-note__number">01</span>
          <div>
            <h3>Turkayamjal</h3>
            <p>
              Our office is in Raghavendra Nagar Colony, Patiguda, Turkayamjal, Telangana 501510.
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
              We also visit nearby colonies and towns. Share your area with us to check timings.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EmergencyCTA() {
  return (
    <section className="emergency-band" aria-labelledby="emergency-title">
      <Reveal className="site-container emergency-band__inner" y={18}>
        <div className="emergency-band__copy">
          <span className="eyebrow">24/7 Urgent Help</span>
          <h2 id="emergency-title">Need a septic tanker right now?</h2>
          <p>Call or WhatsApp us with your area in Hyderabad or Turkayamjal.</p>
        </div>
        <div className="emergency-band__actions">
          <MagneticCTA strength={0.2}>
            <Button asChild size="lg" variant="secondary">
              <a href={business.phoneHref}>
                <Phone aria-hidden="true" /> Call {business.phoneDisplay}
              </a>
            </Button>
          </MagneticCTA>
          <MagneticCTA strength={0.16}>
            <Button asChild size="lg" variant="outline">
              <a href={business.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> WhatsApp Us
              </a>
            </Button>
          </MagneticCTA>
        </div>
      </Reveal>
    </section>
  );
}

export function CustomerFeedbackInvite() {
  return (
    <Reveal className="feedback-strip" y={14}>
      <div className="feedback-strip__copy">
        <span className="eyebrow">Customer Feedback</span>
        <h2>Used our cleaning service recently?</h2>
        <p>Tell us how our team did so we can keep improving our service.</p>
      </div>
      <div className="feedback-strip__action">
        <Button asChild variant="outline">
          <Link to="/contact">
            Send feedback <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </Reveal>
  );
}

export function QuickContact() {
  return (
    <div className="quick-contact">
      <span className="quick-contact__rule" aria-hidden="true" />
      <span className="eyebrow">Call Us Directly</span>
      <a href={business.phoneHref} className="quick-contact__number">
        <Phone aria-hidden="true" /> {business.phoneDisplay}
      </a>
      <p>24/7 Emergency Septic Tank Cleaning</p>
      <div className="quick-contact__actions">
        <Button asChild variant="secondary">
          <Link to="/contact">
            Book a cleaning <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <a href={business.whatsappHref} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" /> WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
