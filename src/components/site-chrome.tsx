import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { EASE_PREMIUM, MagneticCTA } from "@/components/motion-primitives";
import krnLogo from "@/assets/krn-logo.jpg";
import { business, navigation, services } from "@/lib/site-content";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="site-header">
      <div className="site-topline">
        <div className="site-container site-topline__inner">
          <span className="site-topline__item">
            <span className="site-status-dot" aria-hidden="true" />
            Emergency Septic Tank Cleaning · Open 24/7
          </span>
          <span className="site-topline__location">
            <MapPin aria-hidden="true" /> Hyderabad &amp; Turkayamjal
          </span>
        </div>
      </div>
      <div className={`site-nav-wrap${scrolled ? " is-scrolled" : ""}`}>
        <div className="site-container site-nav">
          <Link className="brand-lockup" to="/" aria-label={`${business.name} home`}>
            <img
              className="brand-lockup__logo"
              src={krnLogo}
              alt={business.name}
              decoding="async"
            />
          </Link>

          <nav className="site-nav__links" aria-label="Primary navigation">
            {navigation.map((item) => {
              const isActive =
                item.to === "/"
                  ? pathname === "/"
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`site-nav__link${isActive ? " is-active" : ""}`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="site-nav__pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                  <span className="site-nav__link-label">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="site-nav__actions">
            <Button asChild variant="outline" size="sm" className="site-nav__whatsapp">
              <a href={business.whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" /> WhatsApp
              </a>
            </Button>
            <MagneticCTA strength={0.18}>
              <Button asChild size="sm" className="site-nav__book">
                <Link to="/contact">
                  Book Cleaning <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </MagneticCTA>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="site-nav__menu-toggle"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-site-navigation"
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-site-navigation"
              className="site-mobile-nav is-open"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.26, ease: EASE_PREMIUM }}
            >
              <div className="site-container site-mobile-nav__inner">
                {navigation.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    activeProps={{ className: "site-mobile-nav__link is-active" }}
                    inactiveProps={{ className: "site-mobile-nav__link" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                ))}
                <a
                  className="site-mobile-nav__call"
                  href={business.phoneHref}
                  onClick={() => setMobileOpen(false)}
                >
                  <Phone aria-hidden="true" /> Call {business.phoneDisplay}
                </a>
                <div className="site-mobile-nav__actions">
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={business.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setMobileOpen(false)}
                    >
                      <MessageCircle aria-hidden="true" /> WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="sm">
                    <Link to="/contact" onClick={() => setMobileOpen(false)}>
                      Book Cleaning <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__main">
        <div className="site-footer__brand">
          <Link className="brand-lockup brand-lockup--footer" to="/" aria-label="KRN home">
            <img
              className="brand-lockup__logo brand-lockup__logo--footer"
              src={krnLogo}
              alt={business.name}
              decoding="async"
            />
          </Link>
          <p>We clean septic tanks and remove waste safely in Hyderabad and Turkayamjal.</p>
          <Button asChild variant="default" size="sm">
            <a href={business.whatsappHref} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" /> WhatsApp Us
            </a>
          </Button>
        </div>

        <div className="site-footer__column">
          <h2>Quick Links</h2>
          <Link to="/about">About KRN</Link>
          <Link to="/services">Services</Link>
          <Link to="/service-areas">Areas We Cover</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="site-footer__column">
          <h2>Our Services</h2>
          {services.map((service) => (
            <Link key={service.title} to="/services" hash={service.id}>
              {service.title}
            </Link>
          ))}
        </div>

        <div className="site-footer__column site-footer__address">
          <h2>Visit Us</h2>
          <address>
            {business.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <a
            className="site-footer__map-link"
            href={business.mapsHref}
            target="_blank"
            rel="noreferrer"
          >
            Open in Maps <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={business.phoneHref}>
            <Phone aria-hidden="true" /> {business.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="site-container site-footer__bottom">
        <p>© KRN Septic Tank Cleaning Services</p>
        <a href="https://peakoo.agency/" target="_blank" rel="noreferrer">
          Designed &amp; Developed by Peakoo Agency <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}

export function FloatingSiteControls() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="floating-dock" aria-label="Quick site actions">
      <AnimatePresence>
        {showTop ? (
          <motion.button
            key="back-to-top"
            type="button"
            className="floating-dock__btn floating-dock__btn--top"
            aria-label="Scroll back to top"
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <ArrowUp aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>

      <a
        href={business.whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="floating-dock__btn floating-dock__btn--whatsapp"
        aria-label="Chat with KRN on WhatsApp"
      >
        <MessageCircle aria-hidden="true" />
        <span className="floating-dock__label">WhatsApp</span>
      </a>
    </div>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
      <FloatingSiteControls />
    </>
  );
}
