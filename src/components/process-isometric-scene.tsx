import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import krnStepBooking from "@/assets/krn-step-booking.jpg";
import krnStepTeamArrives from "@/assets/krn-step-team-arrives.jpg";
import krnStepSepticCleaning from "@/assets/krn-step-septic-cleaning.jpg";
import krnStepWasteRemoval from "@/assets/krn-step-waste-removal.jpg";
import krnStepCleaningCompleted from "@/assets/krn-step-cleaning-completed.jpg";

interface StagePhoto {
  src: string;
  alt: string;
  objectPosition: string;
}

const STAGE_PHOTOS: StagePhoto[] = [
  {
    src: krnStepBooking,
    alt: "Customer contacting KRN Septic Tank Cleaners from home using a smartphone",
    objectPosition: "50% 25%",
  },
  {
    src: krnStepTeamArrives,
    alt: "Three uniformed KRN team workers arriving with their vacuum tanker in protective helmets and vests",
    objectPosition: "50% 22%",
  },
  {
    src: krnStepSepticCleaning,
    alt: "KRN technician guiding the heavy suction pipe into a residential septic tank inspection pit",
    objectPosition: "50% 35%",
  },
  {
    src: krnStepWasteRemoval,
    alt: "KRN crew removing sludge and waste along a drainage channel with safety gear",
    objectPosition: "50% 30%",
  },
  {
    src: krnStepCleaningCompleted,
    alt: "Two KRN crew workers standing on a clean paved walkway after completing the cleaning job",
    objectPosition: "50% 25%",
  },
];

export function ProcessIsometricScene({ activeStage }: { activeStage: number }) {
  const prefersReduced = useReducedMotion();
  const safeIndex = Math.min(STAGE_PHOTOS.length - 1, Math.max(0, activeStage));
  const current = STAGE_PHOTOS[safeIndex] ?? STAGE_PHOTOS[0]!;

  useEffect(() => {
    STAGE_PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
  }, []);

  return (
    <div className="process-photo-frame">
      <AnimatePresence initial={false} mode="sync">
        <motion.img
          key={current.src}
          src={current.src}
          alt={current.alt}
          className="process-photo-img"
          style={{ objectPosition: current.objectPosition }}
          initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1 }}
          animate={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1.045 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: prefersReduced ? 0 : 0.45, ease: "easeOut" },
            scale: { duration: prefersReduced ? 0 : 0.85, ease: [0.16, 1, 0.3, 1] },
          }}
        />
      </AnimatePresence>
      <div className="process-photo-overlay" aria-hidden="true" />
    </div>
  );
}
