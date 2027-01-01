import heroSpaCucumberImg from '../assets/images/hero_spa_cucumber_1798808812061.jpg';
import heroPalmPortraitImg from '../assets/images/hero_palm_portrait_1798808811843.jpg';
import hairStraighteningImg from '../assets/images/service_hair_straightening_1798808812097.jpg';
import skinCareWaxingImg from '../assets/images/service_skincare_waxing_1798808812766.jpg';
import faceMakeoversImg from '../assets/images/service_face_makeovers_1798808811767.jpg';
import bridalMakeupImg from '../assets/images/service_bridal_makeup_1798808813589.jpg';

export const HERO_IMAGES = {
  cucumber: heroSpaCucumberImg,
  palm: heroPalmPortraitImg,
  aboutBride: '/assets/extracted/about_bride.png',
};

export interface SalonService {
  id: string;
  title: string;
  image: string;
  duration: string;
  price: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  bgTone: string;
}

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'hair-straightening',
    title: 'Hair Straightening',
    image: hairStraighteningImg,
    duration: '120 min',
    price: '$110',
    shortDesc: 'Silk-smooth keratin and ceramic straightening tailored for lasting shine.',
    fullDesc:
      'Transform frizz into mirror-smooth elegance using formaldehyde-free keratin blends, protective botanical serums, and temperature-calibrated ceramic plates designed to preserve natural hair volume and health.',
    highlights: [
      'Deep scalp cleanse and moisture diagnostic',
      'Botanical heat-shield serum infusion',
      'Precision ceramic straightening pass',
      'Lasting humidity protection for up to 16 weeks',
    ],
    bgTone: '#E5DCD5',
  },
  {
    id: 'skin-care-waxing',
    title: 'Skin Care / Waxing',
    image: skinCareWaxingImg,
    duration: '75 min',
    price: '$85',
    shortDesc: 'Gentle botanical masks and warm honey waxing for calm, glowing skin.',
    fullDesc:
      'Indulge in soothing organic treatments crafted for sensitive skin. Our aestheticians pair cooling clay and floral masks with gentle, low-temperature honey-infused waxing for silky softness without irritation.',
    highlights: [
      'Skin-type analysis with gentle exfoliation',
      'Cooling rose & aloe soothing clay mask',
      'Organic chamomile warm waxing',
      'Post-treatment hydrating botanical mist',
    ],
    bgTone: '#536247',
  },
  {
    id: 'face-makeovers',
    title: 'Face Makeovers',
    image: faceMakeoversImg,
    duration: '90 min',
    price: '$145',
    shortDesc: 'Ultrasonic radiance facials and sculpted studio glow makeovers.',
    fullDesc:
      'Revive dull, tired skin with dual-wand ultrasonic toning, lymphatic facial sculpting, and weightless luminous complexion artistry that enhances your natural contours for any occasion or evening event.',
    highlights: [
      'Microcurrent & ultrasonic skin lift',
      'Collagen-boosting peptide ampoule infusion',
      'Soft-focus luminous base and eye framing',
      'Long-wear breathable finishing setting veil',
    ],
    bgTone: '#D6DCE1',
  },
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    image: bridalMakeupImg,
    duration: '180 min',
    price: '$320',
    shortDesc: 'Timeless traditional & modern bridal artistry, draping, and hairstyling.',
    fullDesc:
      'Walk into your wedding day glowing with confidence. Our bridal directors design custom HD and airbrush looks tailored to your lehenga palette, lighting, and jewelry—complete with floral hairstyling and dupatta draping.',
    highlights: [
      'Pre-wedding skin prep & shade consultation',
      'Sweat-proof HD / airbrush bridal makeup',
      'Intricate bun, gajra & maang tikka setting',
      'Precision saree / dupatta draping assistance',
    ],
    bgTone: '#8C1D20',
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'trisha',
    name: 'Trisha Sananda',
    role: 'Bridal Client · New Delhi',
    avatar: '/assets/extracted/testi_1.jpg',
    quote:
      'Shree Salon made my wedding morning completely serene. My bridal makeup felt feather-light, stayed radiant through twelve hours of celebrations, and looked breathtaking in every photograph.',
  },
  {
    id: 'meera',
    name: 'Meera Kapoor',
    role: 'Hair Spa Member',
    avatar: '/assets/extracted/testi_2.jpg',
    quote:
      'After my first keratin straightening session here, I have not touched a flat iron in months. The stylists genuinely listen to your hair texture and explain every gentle product they use.',
  },
  {
    id: 'ananya',
    name: 'Ananya Verma',
    role: 'Skin Care Client',
    avatar: '/assets/extracted/testi_3.jpg',
    quote:
      'The botanical facial and waxing studio is spotless, peaceful, and wonderfully thoughtful. My skin always leaves calm, deeply hydrated, and naturally luminous with zero redness.',
  },
  {
    id: 'priya',
    name: 'Priya Malhotra',
    role: 'Event Makeover Client',
    avatar: '/assets/extracted/testi_4.jpg',
    quote:
      'I booked the Favorite Plan before my sister’s reception and every single therapist worked like magic. From the relaxing body massage to the sculpted glow makeover, it felt truly five-star.',
  },
  {
    id: 'kavya',
    name: 'Kavya Nair',
    role: 'Loyalty Package Guest',
    avatar: '/assets/extracted/testi_5.jpg',
    quote:
      'Warm hospitality, transparent package pricing, and artists who elevate your natural features instead of masking them. Shree Salon is easily my favorite retreat in Delhi.',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  bio: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'lara',
    name: 'Lara Vela',
    role: 'Lead Makeup Artist',
    experience: '9 Years Experience',
    image: '/assets/extracted/team_lara.jpg',
    bio: 'Specializes in soft editorial glam, luminous skin finishes, and custom event makeovers tailored to every undertone.',
  },
  {
    id: 'tithi',
    name: 'Tithi Bhuiya',
    role: 'Senior Aesthetician',
    experience: '15 Years Experience',
    image: '/assets/extracted/team_tithi.jpg',
    bio: 'Holistic skincare specialist focused on gentle facial sculpting, soothing organic masks, and barrier repair therapies.',
  },
  {
    id: 'kingsuk',
    name: 'Kingsuk Yadav',
    role: 'Master Hair Stylist',
    experience: '11 Years Experience',
    image: '/assets/extracted/team_kingsuk.jpg',
    bio: 'Renowned across Delhi for silky keratin transformations, precision layering, and dimensional glossy hair coloring.',
  },
  {
    id: 'dani',
    name: 'Dani Zaveda',
    role: 'Spa & Wellness Director',
    experience: '8 Years Experience',
    image: '/assets/extracted/team_dani.jpg',
    bio: 'Curates aromatherapy rituals, restorative body therapies, and relaxing pre-bridal pampering itineraries.',
  },
  {
    id: 'nisha',
    name: 'Nisha Chatterjee',
    role: 'Bridal Creative Head',
    experience: '12 Years Experience',
    image: '/assets/extracted/team_nisha.jpg',
    bio: 'Leads traditional and contemporary bridal styling, jewelry setting, floral hair artistry, and heritage draping.',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  featured: boolean;
  subtitle: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic Plans',
    price: 125,
    featured: false,
    subtitle: 'Essential monthly refresh',
    features: [
      'Nail Cutting',
      'Hair Coloring',
      'Spa Therapy',
      'Body Massage',
      'Manicure',
    ],
  },
  {
    id: 'medium',
    name: 'Medium Plan',
    price: 304,
    featured: false,
    subtitle: 'Elevated studio care',
    features: [
      'Nail Cutting',
      'Double Hair Coloring',
      'Spa Therapy',
      'Body Massage',
      'Manicure',
    ],
  },
  {
    id: 'favorite',
    name: 'Favorite Plan',
    price: 394,
    featured: true,
    subtitle: 'Most loved by Delhi guests',
    features: [
      'Nail Cutting',
      'Double Hair Coloring',
      'Spa Therapy',
      'Body Massage',
      'Customized Manicure',
    ],
  },
  {
    id: 'ultra',
    name: 'Ultra Plan',
    price: 620,
    featured: false,
    subtitle: 'Complete luxury indulgence',
    features: [
      'Nail Cutting, Coloring',
      'Customized Hair Coloring',
      'Ultra Spa Therapy',
      'Body Massage',
      'Customized Manicure',
    ],
  },
];

export interface BlogPost {
  id: string;
  date: string;
  author: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  featured: boolean;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'complete-salon-guide',
    date: '25.09.2024',
    author: 'Devera Dash',
    title: 'How to Prepare Your Hair & Skin Before a Seasonal Salon Makeover',
    excerpt:
      'Organize your pre-appointment routine into clear steps—deep hydration, gentle exfoliation, and color-safe care—so your blow-dry, facial, and gloss results last weeks longer.',
    readTime: '4 min read',
    image: '/assets/extracted/blog_featured.jpg',
    featured: true,
    content: [
      'A radiant salon transformation starts forty-eight hours before you step into the styling chair. Gently clarifying residue from your scalp allows keratin smoothing masks and hair glosses to bond evenly from root to tip.',
      'For facial treatments and bridal trials, pause strong exfoliating acids three days prior and focus on barrier-friendly hydration. Well-moisturized skin absorbs botanical serums faster and holds luminous makeup effortlessly.',
      'Always bring inspiration photos that reflect your natural hair density and skin undertone. During your Shree Salon consultation, our stylists tailor every temperature setting, brush size, and pigment blend uniquely to you.',
    ],
  },
  {
    id: 'golden-wax-ritual',
    date: '25.09.2024',
    author: 'Devera Dash',
    title: 'Why Warm Botanical Honey Waxing Keeps Sensitive Skin Calm & Smooth',
    excerpt:
      'Learn how low-temperature organic wax formulas soothe redness and leave skin hydrated for weeks.',
    readTime: '3 min read',
    image: '/assets/extracted/blog_wax.jpg',
    featured: false,
    content: [
      'Traditional synthetic strip waxes can leave delicate skin feeling tight and flushed. Botanical honey wax melts at a gentler warmth, gripping fine hair cleanly while calming the skin barrier underneath.',
      'Follow your waxing session with aloe-chamomile mist and avoid hot showers for twelve hours to maintain silky smoothness without irritation.',
    ],
  },
  {
    id: 'curated-hair-care-menu',
    date: '01.02.2024',
    author: 'Papuya Gini',
    title: 'Choosing the Right Salon Package: Service Names, Duration & Value',
    excerpt:
      'A transparent guide to pairing haircuts, coloring, spa therapy, and manicure bundles for your schedule.',
    readTime: '3 min read',
    image: '/assets/extracted/blog_styling.jpg',
    featured: false,
    content: [
      'Bundling complementary treatments saves both time and cost while maximizing results. Pairing a restorative hair spa with precision coloring seals the cuticle for rich, glass-like reflection.',
      'Our Favorite Plan combines customized manicure care, double hair coloring, body massage, and spa therapy into one seamless three-hour sanctuary visit.',
    ],
  },
  {
    id: 'bridal-braid-inspiration',
    date: '16.07.2024',
    author: 'Kamlesh Babu',
    title: 'Timeless Braided Bridal Hairstyles That Stay Fresh All Evening',
    excerpt:
      'Explore soft textured twists, pearl pins, and floral accents crafted for outdoor and evening weddings.',
    readTime: '4 min read',
    image: '/assets/extracted/blog_braid.jpg',
    featured: false,
    content: [
      'Textured low buns and cascading side braids offer unmatched elegance while keeping hair comfortably secured during dancing and warm weather.',
      'Pair delicate pearl sprigs with freshly woven jasmine or baby’s breath anchored softly to prevent slipping through long ceremonial hours.',
    ],
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Plans', href: '#plans' },
  { label: 'Contact', href: '#contact' },
];
