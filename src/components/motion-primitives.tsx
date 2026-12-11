import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type MotionStyle,
} from "framer-motion";

export const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  id,
}: {
  children: ReactNode;
  className?: string | undefined;
  delay?: number;
  y?: number;
  id?: string | undefined;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      className={className}
      initial={{ opacity: 0.01, y: Math.min(y, 16) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: EASE_PREMIUM }}
    >
      {children}
    </motion.div>
  );
}

export function HeroStagger({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string | undefined;
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: EASE_PREMIUM }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticCTA({
  children,
  className,
  strength = 0.24,
}: {
  children: ReactNode;
  className?: string | undefined;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24 });
  const springY = useSpring(y, { stiffness: 320, damping: 24 });

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`magnetic-cta ${className ?? ""}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}

export function SpotlightCard({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string | undefined;
  id?: string | undefined;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    setCoords({ x: px, y: py, active: true });
  }

  function handleMouseLeave() {
    setCoords((prev) => ({ ...prev, active: false }));
  }

  if (prefersReduced) {
    return (
      <article id={id} className={`spotlight-card ${className ?? ""}`}>
        {children}
      </article>
    );
  }

  return (
    <motion.article
      ref={ref}
      id={id}
      className={`spotlight-card ${className ?? ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE_PREMIUM }}
      style={
        {
          "--spot-x": `${coords.x}%`,
          "--spot-y": `${coords.y}%`,
          "--spot-opacity": coords.active ? "1" : "0",
        } as MotionStyle
      }
    >
      {children}
    </motion.article>
  );
}
