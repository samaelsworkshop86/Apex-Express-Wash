export const ASSETS = {
  heroPorsche: import.meta.env.BASE_URL + 'assets/aistudio/1798487914807_103_mxa5_5162593d.jpg',
  tunnelBmw: import.meta.env.BASE_URL + 'assets/aistudio/1798487909760_104_b5wo_7cc4294a.jpg',
  beforeAfterX5: import.meta.env.BASE_URL + 'assets/aistudio/1798487903508_105_udj6_569f0296.jpg',
  ceramicHood: import.meta.env.BASE_URL + 'assets/aistudio/1798487896682_106_1bdb_39fc5fa8.jpg',
  vacuumCanopy: import.meta.env.BASE_URL + 'assets/aistudio/1798487789986_109_tg9a_bc1875ea.jpg',
} as const;

export const BUSINESS_INFO = {
  name: 'Apex Express Wash & Detail',
  phoneDisplay: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  addressLine1: '1234 Shine Way',
  addressLine2: 'Suite 100, Anytown, CA 90001',
  fullAddress: '1234 Shine Way, Suite 100, Anytown, CA 90001',
  hoursWeekday: 'Mon–Sat: 7:00 AM – 9:00 PM',
  hoursSunday: 'Sun: 8:00 AM – 8:00 PM',
  demoNotice: 'Demo placeholder phone, address, and pricing shown for preview purposes.',
};

export interface WashPlan {
  id: 'basic' | 'protect' | 'ceramic' | 'ultimate';
  name: string;
  tagline: string;
  singlePrice: number;
  monthlyPrice: number;
  monthlySuffix: string;
  singleSavingsNote: string;
  monthlySavingsNote: string;
  popular?: boolean;
  featuredImage?: string;
  features: string[];
  ctaLabelMonthly: string;
  ctaLabelSingle: string;
}

export const WASH_PLANS: WashPlan[] = [
  {
    id: 'basic',
    name: 'Basic Wash',
    tagline: 'Fast everyday exterior refresh with pH-balanced soap.',
    singlePrice: 12,
    monthlyPrice: 24.99,
    monthlySuffix: '/mo',
    singleSavingsNote: 'Single express pass',
    monthlySavingsNote: 'Pays for itself in 3 washes',
    features: [
      'pH-Balanced Pre-Soak Bath',
      'Soft-Touch or Touchless Cycle',
      'High-Pressure Wheel Blast',
      'Spot-Free RO Rinse',
      'Heated Forced-Air Dry',
      'Free Access to 20 Vacuum Stalls',
    ],
    ctaLabelMonthly: 'Join Unlimited Club',
    ctaLabelSingle: 'Book Basic Wash',
  },
  {
    id: 'protect',
    name: 'Protect & Shine',
    tagline: 'Deep foam cleaning with undercarriage defense and wheel gloss.',
    singlePrice: 18,
    monthlyPrice: 34.99,
    monthlySuffix: '/mo',
    singleSavingsNote: 'Single express pass',
    monthlySavingsNote: 'Save 51% at 4 washes/mo',
    features: [
      'Everything in Basic Wash',
      'Triple Foam Conditioning',
      'High-Pressure Underbody Flush',
      'Carnauba Clear-Coat Sealant',
      'Satin Tire Shine Application',
      'Free Vacuum & Air Blaster Stalls',
    ],
    ctaLabelMonthly: 'Join Unlimited Club',
    ctaLabelSingle: 'Book Protect & Shine',
  },
  {
    id: 'ceramic',
    name: 'Ceramic Shield',
    tagline: 'Mirror gloss and hydrophobic water beading built for daily drivers.',
    singlePrice: 24,
    monthlyPrice: 44.99,
    monthlySuffix: '/mo',
    singleSavingsNote: 'Our #1 single wash',
    monthlySavingsNote: 'Save 53% at 4 washes/mo',
    popular: true,
    featuredImage: ASSETS.ceramicHood,
    features: [
      'Everything in Protect & Shine',
      'Nano-Ceramic Paint Shield',
      'Graphene Wax Bonding Layer',
      'Hydrophobic Rain Repellent',
      'Extreme Wheel & Rim Polish',
      'Priority Express Member Lane',
    ],
    ctaLabelMonthly: 'Join Unlimited Club',
    ctaLabelSingle: 'Book Ceramic Shield',
  },
  {
    id: 'ultimate',
    name: 'Ultimate Detail',
    tagline: 'Unlimited top-tier washes or full interior & exterior studio reset.',
    singlePrice: 149,
    monthlyPrice: 79.99,
    monthlySuffix: '/mo',
    singleSavingsNote: 'Full bumper-to-bumper detail',
    monthlySavingsNote: 'Save up to 60% with weekly visits',
    features: [
      'All Ceramic Shield Tunnel Treatments',
      'Monthly Interior Vacuum & Wipe-Down',
      'Streak-Free Glass & Mirror Care',
      'Bug, Tar & Road-Salt Decontamination',
      'UV Trim & Dash Conditioning',
      'Leather Seat Treatment (Single Detail)',
    ],
    ctaLabelMonthly: 'Join Unlimited Club',
    ctaLabelSingle: 'Book Ultimate Detail',
  },
];

export interface TrustStat {
  id: string;
  target: number;
  decimals?: number;
  suffix: string;
  label: string;
  showStars?: boolean;
  icon: 'car' | 'google' | 'droplet' | 'vacuum';
}

export const TRUST_STATS: TrustStat[] = [
  {
    id: 'cars',
    target: 150000,
    suffix: '+',
    label: 'Cars Washed',
    icon: 'car',
  },
  {
    id: 'rating',
    target: 4.9,
    decimals: 1,
    suffix: '/5',
    label: 'Google Rating',
    showStars: true,
    icon: 'google',
  },
  {
    id: 'water',
    target: 92,
    suffix: '%',
    label: 'Water Recycled',
    icon: 'droplet',
  },
  {
    id: 'vacuums',
    target: 20,
    suffix: '',
    label: 'Free Vacuum Stalls',
    icon: 'vacuum',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  vehicle: string;
  dateLabel: string;
  rating: number;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Marcus Delgado',
    vehicle: '2024 BMW X5',
    dateLabel: '2 weeks ago',
    rating: 5,
    quote:
      'I drive in coated in highway grime and roll out under three minutes looking showroom fresh. The Ceramic Shield keeps rain flying right off my windshield.',
  },
  {
    id: 'rev-2',
    name: 'Hannah Lindstrom',
    vehicle: '2023 Porsche Macan',
    dateLabel: '1 month ago',
    rating: 5,
    quote:
      'Zero swirl marks on jet-black paint. The option to toggle touchless when I want extra peace of mind is why I cancelled my old car wash membership.',
  },
  {
    id: 'rev-3',
    name: 'Devon Brooks',
    vehicle: '2022 Ford F-150 Lightning',
    dateLabel: '3 weeks ago',
    rating: 5,
    quote:
      'The 20 free vacuum stalls actually have serious suction and compressed air tools to clear cupholders. Staff greets everyone with a smile and keeps the lane moving fast.',
  },
  {
    id: 'rev-4',
    name: 'Priya Nair',
    vehicle: '2025 Tesla Model Y',
    dateLabel: '1 week ago',
    rating: 5,
    quote:
      'Joined the Unlimited Wash Club on day one. Two washes already paid for half the month, and the spot-free RO rinse leaves zero mineral marks on the glass roof.',
  },
  {
    id: 'rev-5',
    name: 'Tyler Kowalski',
    vehicle: '2021 Audi Q7',
    dateLabel: '2 months ago',
    rating: 5,
    quote:
      'Cleanest express tunnel around. My tire sidewalls come out crisp satin instead of greasy sling, and the underbody flush knocked off a whole winter of road salt.',
  },
  {
    id: 'rev-6',
    name: 'Elena Morales',
    vehicle: '2024 Honda CR-V Hybrid',
    dateLabel: '3 days ago',
    rating: 5,
    quote:
      'Love knowing 92% of the water gets filtered and recycled on site. Fast, spotless, shaded vacuum canopy, and my car still beads water a week later.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are the soft-touch wraps safe for dark paint and ceramic coatings?',
    answer:
      'Yes. Our closed-cell microfiber wraps repel grit instead of trapping it, run continuously lubricated in pH-balanced foam, and can be switched to a 100% touchless high-pressure cycle at the gate anytime.',
  },
  {
    id: 'faq-2',
    question: 'How does the Unlimited Wash Club license plate pass work?',
    answer:
      'When you join, our lane camera reads your plate (or optional windshield tag) and opens the member gate automatically. Wash up to once per day with zero lines and no long-term contracts.',
  },
  {
    id: 'faq-3',
    question: 'Are the vacuums, air blasters, and mat clips really free?',
    answer:
      'Completely free with every single wash and membership. Pull straight into any of our 20 shaded canopy stalls for dual-turbine suction, compressed air detail nozzles, and complimentary microfiber towels.',
  },
  {
    id: 'faq-4',
    question: 'Can I pause, change plans, or cancel my membership?',
    answer:
      'Yes. You can switch tiers, pause while traveling, or cancel anytime at least 3 days before your monthly renewal date with no cancellation fees.',
  },
];
