import krnDayTeam from "@/assets/krn-day-team.jpg";
import krnHeroFleet from "@/assets/krn-hero-fleet.jpg";
import krnSuctionService from "@/assets/krn-suction-service.jpg";
import krnHeroCrew from "@/assets/krn-hero-crew.jpg";
import krnLocationYard from "@/assets/krn-location-yard.jpg";

export const WORKFLOW_STEP_PHOTOS = [
  {
    src: krnDayTeam,
    alt: "KRN cleaning team ready to take service bookings by phone or WhatsApp",
    objectPosition: "center 24%",
  },
  {
    src: krnHeroFleet,
    alt: "KRN vacuum cleaning tanker arriving at a residential street",
    objectPosition: "62% 52%",
  },
  {
    src: krnSuctionService,
    alt: "KRN worker using suction equipment to clean a septic tank",
    objectPosition: "center 32%",
  },
  {
    src: krnHeroCrew,
    alt: "KRN crew securing tank hoses for safe waste transport",
    objectPosition: "60% 45%",
  },
  {
    src: krnLocationYard,
    alt: "KRN tanker parked neatly after completing septic tank cleaning",
    objectPosition: "center 55%",
  },
] as const;
