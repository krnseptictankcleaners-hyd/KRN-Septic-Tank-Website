import {
  ArrowDownToLine,
  Building2,
  ClipboardCheck,
  Droplets,
  Flame,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Truck,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const business = {
  name: "KRN Septic Tank Cleaning Services",
  shortName: "KRN",
  phoneDisplay: "9948422314",
  phoneHref: "tel:+919948422314",
  whatsappHref: "https://wa.me/919948422314",
  address: "2-20/3, Raghavendra Nagar Colony, Patiguda, Turkayamjal, Telangana 501510, India",
  addressLines: [
    "2-20/3, Raghavendra Nagar Colony, Patiguda",
    "Turkayamjal, Telangana 501510, India",
  ],
  areas: ["Hyderabad", "Turkayamjal"],
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=2-20%2F3%2C%20Raghavendra%20Nagar%20Colony%2C%20Patiguda%2C%20Turkayamjal%2C%20Telangana%20501510%2C%20India",
} as const;

export function buildWhatsappBookingHref(message: string): string {
  return `${business.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export type IconContent = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type ServiceImageKey =
  | "tanker-site"
  | "suction-service"
  | "tank-work"
  | "field-team"
  | "day-team"
  | "hero-cinematic"
  | "basement-drainage";

export type ServiceItem = IconContent & {
  id: string;
  number: string;
  badge: string;
  priceTag: string;
  imageKey: ServiceImageKey;
  enquiryService:
    | "Septic tank cleaning"
    | "Septic tank emptying"
    | "Emergency septic tank cleaning"
    | "Not sure yet";
  highlights: readonly string[];
  whatsappMessage: string;
  details: string;
};

export const services: ServiceItem[] = [
  {
    id: "septic-tank-cleaning",
    number: "01",
    icon: Truck,
    badge: "Homes, Villas & Apartments",
    priceTag: "₹2,000 – ₹3,000",
    imageKey: "tanker-site",
    title: "1. Septic Tank Cleaning",
    enquiryService: "Septic tank cleaning",
    description: "Complete septic tank cleaning and safe waste removal.",
    highlights: [
      "Rates: ₹2,000 (3,000L) • ₹2,500 (7,000L)",
      "Apartments & gated societies: ₹2,500 – ₹3,000",
      "Tank pumping, cleaning & safe outside disposal included",
    ],
    whatsappMessage:
      "Hi KRN, I want to book 1. Septic Tank Cleaning (₹2,000 - ₹3,000). Please share available timing.",
    details:
      "We remove all tank waste with our suction machine and take it safely to an authorized disposal site.",
  },
  {
    id: "drainage-sewer-jetting",
    number: "02",
    icon: Zap,
    badge: "High-Pressure Drain Cleaning",
    priceTag: "From ₹2,000",
    imageKey: "suction-service",
    title: "2. Drainage & Sewer Jetting",
    enquiryService: "Emergency septic tank cleaning",
    description: "Strong water jet cleaning to clear blocked drains and sewer lines.",
    highlights: [
      "Starts from ₹2,000/- per chamber",
      "Clears blocked main sewer lines & manholes",
      "Cleans overhead ceiling pipes & basement drain lines",
    ],
    whatsappMessage:
      "Hi KRN, I want to book 2. Drainage & Sewer Jetting (Starts from ₹2,000/- per chamber). Please share details.",
    details:
      "Fast clearing for blocked main sewer lines, manholes, overhead pipes, and cellar drains across Hyderabad and Turkayamjal.",
  },
  {
    id: "stp-tank-cleaning",
    number: "03",
    icon: Building2,
    badge: "Large STP Tank Cleaning",
    priceTag: "Free Site Visit",
    imageKey: "tank-work",
    title: "3. STP Tank Cleaning (MBBR & SBR Plants)",
    enquiryService: "Septic tank emptying",
    description: "Deep cleaning and sludge removal for large apartment and office STP tanks.",
    highlights: [
      "Free site visit & complete tank check",
      "Clear written price quote with no pressure to book",
      "Built for apartments, IT parks & hospitals",
    ],
    whatsappMessage:
      "Hi KRN, I want to request a free site visit for 3. STP Tank Cleaning (MBBR & SBR Plants).",
    details:
      "Free site visit and clear itemized price quote for apartments, IT parks, commercial buildings, and hospitals.",
  },
  {
    id: "grease-trap-cleaning",
    number: "04",
    icon: Flame,
    badge: "Hotel & Kitchen Drain Clean",
    priceTag: "₹3,000 – ₹5,000",
    imageKey: "hero-cinematic",
    title: "4. Grease Trap & Kitchen Drain Cleaning",
    enquiryService: "Septic tank cleaning",
    description: "Oil, grease, and food waste cleaning for hotel and restaurant kitchens.",
    highlights: [
      "Small tanker (3,000L): ₹3,000/-",
      "Big tanker (5,000–7,000L): ₹5,000/-",
      "Night cleaning available so your kitchen stays open",
    ],
    whatsappMessage:
      "Hi KRN, I want to book 4. Grease Trap & Kitchen Drain Cleaning (₹3,000 - ₹5,000). Please share slots.",
    details:
      "Day or night cleaning for restaurants, hotels, cloud kitchens, and canteens without stopping your kitchen work.",
  },
  {
    id: "portable-toilet-sanitation",
    number: "05",
    icon: Sparkles,
    badge: "Sites & Outdoor Events",
    priceTag: "From ₹2,500",
    imageKey: "day-team",
    title: "5. Portable Toilet Cleaning",
    enquiryService: "Septic tank emptying",
    description: "Clean emptying, pressure washing, and fresh chemical refill for mobile toilets.",
    highlights: [
      "Trip rate: Starts from ₹2,500/- per trip",
      "Ideal for construction sites, labour camps & events",
      "Includes water pressure wash & fresh chemical refill",
    ],
    whatsappMessage:
      "Hi KRN, I want to book 5. Portable Toilet Cleaning (Starts from ₹2,500/- per trip).",
    details: "One-time or regular cleaning for construction sites, work camps, and outdoor events.",
  },
  {
    id: "basement-cellar-drainage",
    number: "06",
    icon: ArrowDownToLine,
    badge: "Fits Low Parking Under 2.4m",
    priceTag: "₹2,500 Fixed",
    imageKey: "basement-drainage",
    title: "6. Basement & Cellar Drainage (B1/B2/B3)",
    enquiryService: "Emergency septic tank cleaning",
    description: "Small tankers built to enter low underground parking levels.",
    highlights: [
      "Fixed rate: ₹2,500/- per trip (all-inclusive)",
      "Fits low-ceiling B1/B2/B3 parking decks & garages",
      "Pumps out side drains, sump pits & lift pits",
    ],
    whatsappMessage:
      "Hi KRN, I want to book 6. Basement & Cellar Drainage (₹2,500/- fixed per trip).",
    details:
      "All-inclusive pumping for flooded basements, low parking floors, side drains, and lift pits.",
  },
];

export const reasons: IconContent[] = [
  {
    icon: MapPin,
    title: "Local Hyderabad Team",
    description:
      "We provide septic tank cleaning in Hyderabad, Turkayamjal, and nearby areas. Call us to check your area.",
  },
  {
    icon: Truck,
    title: "Powerful Suction Tankers",
    description: "We clean septic tanks quickly using strong suction machines and clean pipes.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Service",
    description:
      "We carry all collected waste in closed tankers and empty it safely at an authorized disposal site.",
  },
];

export const processSteps = [
  {
    icon: PhoneCall,
    title: "Book Your Service",
    description: "Contact KRN through phone or WhatsApp.",
  },
  {
    icon: Truck,
    title: "Our Team Arrives",
    description: "Our cleaning team reaches your location.",
  },
  {
    icon: Waves,
    title: "Septic Tank Cleaning",
    description: "We remove waste using powerful suction equipment.",
  },
  {
    icon: ShieldCheck,
    title: "Waste Removal",
    description: "Collected waste is transported for proper disposal.",
  },
  {
    icon: ClipboardCheck,
    title: "Cleaning Completed",
    description: "Your septic tank is cleaned and the service is completed.",
  },
] satisfies IconContent[];

export const frequentlyAskedQuestions = [
  {
    question: "Which areas do you cover?",
    answer:
      "We provide septic tank cleaning in Hyderabad and Turkayamjal. Call or WhatsApp us to check nearby areas too.",
  },
  {
    question: "Can I call for urgent or night-time cleaning?",
    answer:
      "Yes. We offer 24/7 Emergency Septic Tank Cleaning. Call or WhatsApp 9948422314 anytime with your location.",
  },
  {
    question: "How do you handle the waste?",
    answer:
      "We pump the waste into our closed tanker and take it safely to an authorized disposal site.",
  },
  {
    question: "What details should I share when booking?",
    answer:
      "Please share your name, phone number, area name, and what work you need. You can also tell us if the road is narrow or if the tank is far from the gate.",
  },
];

export const blogPosts = [
  {
    slug: "what-to-expect-from-septic-tank-cleaning",
    category: "Cleaning Guide",
    title: "What happens during a septic tank cleaning visit",
    excerpt:
      "A simple look at our five-step cleaning process, from your first call to safe waste disposal.",
    lead: "Here are the five simple steps our team follows when we clean your septic tank.",
    sections: [
      {
        heading: "1. Call or message us",
        body: "Tell us your area and whether you need regular cleaning, tank emptying, or urgent help. We serve Hyderabad, Turkayamjal, and nearby areas.",
      },
      {
        heading: "2. Our team arrives",
        body: "Once your booking is confirmed, our cleaning tanker reaches your home or building at the agreed time.",
      },
      {
        heading: "3. Waste Removal",
        body: "We place the cleaning pipe into your tank and use our powerful suction machine to pump out the waste.",
      },
      {
        heading: "4. Safe transport",
        body: "All waste stays sealed inside the closed tanker so there is no spilling on your street or property.",
      },
      {
        heading: "5. Safe disposal",
        body: "Our tanker takes the waste to an authorized treatment and disposal site.",
      },
    ],
  },
  {
    slug: "preparing-and-requesting-septic-tank-emptying",
    category: "Before You Book",
    title: "What to share when booking septic tank cleaning",
    excerpt:
      "Simple details to share with us so our tanker arrives prepared and finishes the job smoothly.",
    lead: "Sharing a few quick details upfront helps our team send the right tanker and reach you faster.",
    sections: [
      {
        heading: "1. Share your area or landmark",
        body: "We serve Hyderabad and Turkayamjal. If you live in a nearby area, tell us a landmark so we can confirm right away.",
      },
      {
        heading: "2. Tell us the service you need",
        body: "Let us know if you need regular septic tank cleaning, drainage jetting, STP cleaning, or Emergency Septic Tank Cleaning.",
      },
      {
        heading: "3. Mention gate or parking access",
        body: "Tell us if the lane is narrow, if it is a basement parking area, or how far the tank is from the road so we bring the right pipes.",
      },
      {
        heading: "4. Call or WhatsApp for urgent help",
        body: "If your tank is overflowing, call or WhatsApp 9948422314 anytime—day or night.",
      },
    ],
  },
] as const;
