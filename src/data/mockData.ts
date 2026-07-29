import type { Itinerary, Destination, PricingPlan, FAQItem, AddOn } from '../types';

export const MOCK_DESTINATIONS: Destination[] = [
  {
    id: 'dest-japan',
    name: 'Kyoto & Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    itineraryCount: 24,
  },
  {
    id: 'dest-italy',
    name: 'Amalfi Coast',
    country: 'Italy',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop',
    itineraryCount: 18,
  },
  {
    id: 'dest-iceland',
    name: 'Reykjavik & Ring Road',
    country: 'Iceland',
    image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=800&auto=format&fit=crop',
    itineraryCount: 15,
  },
  {
    id: 'dest-bali',
    name: 'Ubud & Canggu',
    country: 'Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop',
    itineraryCount: 31,
  },
  {
    id: 'dest-france',
    name: 'Paris Secret Gems',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800&auto=format&fit=crop',
    itineraryCount: 20,
  },
];

export const MOCK_ITINERARIES: Itinerary[] = [
  {
    id: 'itin-japan-7d',
    title: '7-Day Japan: Hidden Cafes, Scenic Hikes & Off-Grid Temples',
    destination: 'Tokyo & Kyoto',
    country: 'Japan',
    durationDays: 7,
    price: 189,
    rating: 4.96,
    reviewCount: 142,
    featured: true,
    category: 'Hidden Gems',
    tags: ['Foodie', 'Scenic Hikes', 'Crowd Free', 'Cafes', 'Temples'],
    creator: {
      name: 'Kenji Sato',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      role: 'Tokyo Coffee Curator & Local Hiker',
      verified: true,
      rating: 4.98,
    },
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=800&auto=format&fit=crop',
    ],
    highlights: [
      'Speakeasy vinyl coffee bar tucked in Shimokitazawa',
      'Early sunrise trail up Mount Takao bypassing tourists',
      'Private matcha tea ceremony in an 800-year-old Kyoto garden',
      'Off-the-beaten-path izakaya hopping in Yanaka',
    ],
    includes: [
      'Interactive offline GPS route & map layer',
      'Exact train/metro timestamps & IC card hacks',
      'Japanese food phrase card & reservation templates',
      'Direct WhatsApp access to Kenji for live tips',
    ],
    description:
      'Skip the crowded tourist buses. This curated 7-day guide takes you through secret alleyways, third-wave espresso bars in Tokyo, misty bamboo walks in Arashiyama, and quiet evening ramen spots loved by locals.',
    itineraryDays: [
      {
        day: 1,
        title: 'Tokyo Arrival & Secret Alleyway Ramen',
        activities: [
          {
            id: 'a1',
            time: '09:00 AM',
            name: 'Kissa Roastery Morning Pour-over',
            description: 'Start your morning in a quiet 1970s kissaten roastery in Yanaka.',
            category: 'Cafe',
            location: 'Yanaka, Tokyo',
          },
          {
            id: 'a2',
            time: '02:00 PM',
            name: 'Nezu Shrine Walk',
            description: 'Explore vibrant red torii gates without the Fushimi Inari crowds.',
            category: 'Culture',
            location: 'Nezu, Tokyo',
          },
          {
            id: 'a3',
            time: '07:30 PM',
            name: 'Hidden Tonkotsu Alley Izakaya',
            description: 'Six-seat counter serving smoked chashu and artisanal sake.',
            category: 'Food',
            location: 'Ueno, Tokyo',
          },
        ],
      },
      {
        day: 2,
        title: 'Shimokitazawa Vinyl & Specialty Coffee',
        activities: [
          {
            id: 'b1',
            time: '10:00 AM',
            name: 'Vintage Vinyl & Micro Bakery',
            description: 'Browse rare Japanese jazz records while sipping single-origin Geisha.',
            category: 'Cafe',
            location: 'Shimokitazawa',
          },
          {
            id: 'b2',
            time: '03:00 PM',
            name: 'Gotokuji Lucky Cat Temple',
            description: 'Peaceful sanctuary filled with thousands of beckoning cat statues.',
            category: 'Sightseeing',
            location: 'Setagaya, Tokyo',
          },
          {
            id: 'b3',
            time: '08:00 PM',
            name: 'Subterranean Speakeasy Bar',
            description: 'Craft cocktail bar hidden behind a vintage bookstore door.',
            category: 'Nightlife',
            location: 'Shibuya, Tokyo',
          },
        ],
      },
      {
        day: 3,
        title: 'Mount Takao Alpine Trail & Onsen',
        activities: [
          {
            id: 'c1',
            time: '07:30 AM',
            name: 'Sunrise Trail #4 Ridge Hike',
            description: 'Forest trail crossing suspension bridges with views of Mt. Fuji.',
            category: 'Hike',
            location: 'Mount Takao',
          },
          {
            id: 'c2',
            time: '01:00 PM',
            name: 'Soba Noodles by the Stream',
            description: 'Handmade buckwheat noodles served with wild mountain vegetables.',
            category: 'Food',
            location: 'Takao Base',
          },
          {
            id: 'c3',
            time: '04:00 PM',
            name: 'Hot Spring Soaking Bath',
            description: 'Relax aching muscles in natural thermal outdoor mineral baths.',
            category: 'Culture',
            location: 'Takaosanguchi Onsen',
          },
        ],
      },
    ],
  },
  {
    id: 'itin-amalfi-5d',
    title: '5-Day Amalfi Romance: Secret Clifftop Trails & Lemon Groves',
    destination: 'Positano & Ravello',
    country: 'Italy',
    durationDays: 5,
    price: 210,
    rating: 4.92,
    reviewCount: 98,
    featured: true,
    category: 'Scenic Hikes',
    tags: ['Romance', 'Coastal Hikes', 'Wine Tasting', 'Seafood'],
    creator: {
      name: 'Sofia Moretti',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
      role: 'Amalfi Local Guide & Sommelier',
      verified: true,
      rating: 4.95,
    },
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop',
    ],
    highlights: [
      'Hike the Path of the Gods (Sentiero degli Dei) at golden hour',
      'Private lemon grove farm lunch with homemade limoncello',
      'Cliffside sea kayaking around hidden grottos',
      'Sunset Aperitivo at Ravello’s Villa Cimbrone gardens',
    ],
    includes: [
      'Ferry schedule matrix & water taxi discount code',
      'Hand-picked trattoria reservations guide',
      'Interactive offline hiking route maps',
    ],
    description:
      'Experience Amalfi like an insider. Escape crowded beaches for cliffside walking trails, family-owned vineyards overlooking the Tyrrhenian Sea, and intimate candlelit pasta dinners.',
    itineraryDays: [
      {
        day: 1,
        title: 'Ravello Heights & Classical Villa Gardens',
        activities: [
          {
            id: 'am1',
            time: '10:00 AM',
            name: 'Villa Rufolo Gardens Walk',
            description: 'Panoramic terrace overlooking the turquoise coast.',
            category: 'Sightseeing',
            location: 'Ravello',
          },
          {
            id: 'am2',
            time: '01:00 PM',
            name: 'Lemon Pasta & Organic Wine Lunch',
            description: 'Dine under lemon trellises overlooking terraced slopes.',
            category: 'Food',
            location: 'Scala',
          },
        ],
      },
    ],
  },
  {
    id: 'itin-iceland-10d',
    title: '10-Day Iceland Ring Road: Northern Lights & Volcanic Springs',
    destination: 'Reykjavik & Highlands',
    country: 'Iceland',
    durationDays: 10,
    price: 245,
    rating: 4.98,
    reviewCount: 176,
    featured: true,
    category: 'Scenic Hikes',
    tags: ['Northern Lights', 'Campervan', 'Waterfalls', 'Hot Springs'],
    creator: {
      name: 'Aron Magnússon',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      role: 'Arctic Photographer & Alpine Guide',
      verified: true,
      rating: 4.99,
    },
    coverImage: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1489493585363-d69421e0ede3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?q=80&w=800&auto=format&fit=crop',
    ],
    highlights: [
      'Secret hot springs far from the Blue Lagoon crowds',
      'Ice cave exploration beneath Vatnajökull glacier',
      'Aurora Borealis forecasting map & dark sky spots',
      'Seafood soup in a converted black sand fishing barn',
    ],
    includes: [
      'Offline road safety & weather alert integration',
      'Campervan packing & gas station map',
      'Camera settings cheat sheet for Northern Lights',
    ],
    description:
      'Drive the iconic Ring Road with a local arctic photographer. Discover hidden glacier lagoons, steaming geothermal rivers, and dramatic basalt black sand beaches.',
    itineraryDays: [],
  },
  {
    id: 'itin-bali-6d',
    title: '6-Day Bali Sacred Sanctuary: Jungle Villas & Waterfall Treks',
    destination: 'Ubud & Sidemen',
    country: 'Indonesia',
    durationDays: 6,
    price: 145,
    rating: 4.89,
    reviewCount: 112,
    category: 'Culture',
    tags: ['Wellness', 'Waterfalls', 'Yoga', 'Jungle', 'Organic Food'],
    creator: {
      name: 'Wayan Sudana',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
      role: 'Ubud Eco-Host & Trekking Guide',
      verified: true,
      rating: 4.91,
    },
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop',
    ],
    highlights: [
      'Early sunrise bath at Tirta Empul holy spring water temple',
      'Private bamboo workshop with local artisans in Sidemen',
      'Secret waterfall canyon walk without commercial tours',
    ],
    includes: ['Driver hiring contact list & fair rate guide', 'Plant-based warung directory'],
    description:
      'Immerse yourself in Balinese spirit, serene rice terraces, hidden jungle waterfalls, and rejuvenating farm-to-table dining.',
    itineraryDays: [],
  },
  {
    id: 'itin-paris-4d',
    title: '4-Day Paris Noir: Vintage Jazz, Speakeasies & Art Nouveau',
    destination: 'Marais & Pigalle',
    country: 'France',
    durationDays: 4,
    price: 165,
    rating: 4.91,
    reviewCount: 84,
    category: 'Nightlife',
    tags: ['Jazz', 'Wine Bars', 'Museums', 'Croissants', 'Architecture'],
    creator: {
      name: 'Camille Laurent',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      role: 'Parisian Art Historian & Cocktail Journalist',
      verified: true,
      rating: 4.93,
    },
    coverImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop',
    ],
    highlights: [
      'Underground jazz club where Miles Davis played',
      'Natural wine bar with natural sourdough & aged cheeses',
      'Private rooftop view over Montmartre',
    ],
    includes: ['Skip-the-line museum secret entrances', 'Paris Metro pass guide'],
    description:
      'Experience the romantic, artistic soul of Paris away from tourist traps. Explore hidden courtyard galleries, bohemian wine cellars, and secret vintage boutiques.',
    itineraryDays: [],
  },
];

export const MOCK_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'plan-explorer',
    name: 'Explorer',
    priceMonthly: 0,
    priceYearly: 0,
    description: 'Perfect for casual travelers looking for inspiration and community guides.',
    features: [
      'Access to 50+ free public itineraries',
      'Standard AI Trip Planner (3 trips/month)',
      'Basic offline map downloads',
      'Community discussion forum access',
    ],
    ctaText: 'Get Started Free',
  },
  {
    id: 'plan-pro',
    name: 'Globetrotter Pro',
    priceMonthly: 12,
    priceYearly: 9,
    description: 'For passionate wanderers who want unlimited AI customization and expert access.',
    popular: true,
    features: [
      'Unlimited AI Trip Customization & Live Tweaks',
      'Full access to 1,000+ Verified Local Creator Itineraries',
      'Offline GPS navigation with custom waypoints',
      'Direct WhatsApp chat with local hosts & guides',
      'Exclusive perks & dining reservation concierge',
      'Export to Google Maps, Apple Maps & PDF',
    ],
    ctaText: 'Start 14-Day Free Trial',
  },
  {
    id: 'plan-creator',
    name: 'Local Creator Host',
    priceMonthly: 29,
    priceYearly: 24,
    description: 'For travel bloggers, guides, and creators monetization tools.',
    features: [
      'Publish & sell your custom travel itineraries',
      '85% revenue share on all itinerary sales',
      'Creator analytics dashboard & earnings tracking',
      'Branded itinerary PDF generator',
      'Priority support & badge verification',
    ],
    ctaText: 'Become a Creator',
  },
];

export const MOCK_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How does Wandor work?',
    answer:
      'Wandor combines artificial intelligence with verified itineraries built by passionate local creators. You can browse expert-curated travel guides or prompt our AI with your exact trip parameters to generate a custom day-by-day schedule in seconds.',
  },
  {
    id: 'faq-2',
    category: 'AI Itineraries',
    question: 'Can I customize the AI-generated itinerary?',
    answer:
      'Yes! Every generated itinerary is fully interactive. You can swap activities, adjust pace, add custom notes, change dates, and lock in your favorite spots before exporting to your phone.',
  },
  {
    id: 'faq-3',
    category: 'Bookings & Payments',
    question: 'Are creator itineraries refundable?',
    answer:
      'We offer a 100% satisfaction guarantee. If an itinerary does not meet your expectations or details are outdated, contact support within 7 days of purchase for a full refund.',
  },
  {
    id: 'faq-4',
    category: 'Creators',
    question: 'How can I become a creator and sell itineraries on Wandor?',
    answer:
      'Apply to join our creator network via the Local Creator Host plan. Once verified, you can use our intuitive builder to turn your personal travel knowledge into beautiful, sellable digital itineraries.',
  },
  {
    id: 'faq-5',
    category: 'Bookings & Payments',
    question: 'Do I get offline access when traveling?',
    answer:
      'Yes! All Wandor itineraries can be synced for offline access through the Wandor mobile app or exported directly as interactive Google Maps layers and downloadable PDFs.',
  },
];

export const MOCK_ADD_ONS: AddOn[] = [
  {
    id: 'addon-guide',
    name: 'Private Local Guide Service',
    description: 'Half-day dedicated local host for personalized walking tours.',
    price: 85,
  },
  {
    id: 'addon-transfer',
    name: 'Airport Express Transfer',
    description: 'Door-to-door private luxury vehicle transfer from airport to accommodation.',
    price: 45,
  },
  {
    id: 'addon-esim',
    name: 'Unlimited Local Data eSIM (7 Days)',
    description: 'Instant digital eSIM setup for high-speed 5G mobile data.',
    price: 18,
  },
];
