export type ViewMode = 'home' | 'discover' | 'ai-planner' | 'pricing' | 'faqs';

export interface Activity {
  id: string;
  time: string;
  name: string;
  description: string;
  category: 'Food' | 'Sightseeing' | 'Hike' | 'Culture' | 'Cafe' | 'Nightlife';
  location: string;
  image?: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: Activity[];
}

export interface Creator {
  name: string;
  avatar: string;
  role: string;
  verified: boolean;
  rating: number;
}

export interface Itinerary {
  id: string;
  title: string;
  destination: string;
  country: string;
  durationDays: number;
  price: number;
  rating: number;
  reviewCount: number;
  creator: Creator;
  coverImage: string;
  galleryImages: string[];
  tags: string[];
  category: 'Food & Coffee' | 'Scenic Hikes' | 'Hidden Gems' | 'Luxury' | 'Budget' | 'Culture' | 'Nightlife';
  highlights: string[];
  includes: string[];
  description: string;
  itineraryDays: ItineraryDay[];
  featured?: boolean;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  itineraryCount: number;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface Booking {
  id: string;
  itineraryId: string;
  itineraryTitle: string;
  destination: string;
  coverImage: string;
  startDate: string;
  travelers: number;
  addOns: string[];
  totalPrice: number;
  status: 'Confirmed' | 'Completed' | 'Upcoming';
  bookedAt: string;
  bookingCode: string;
}

export interface FilterState {
  search: string;
  category: string;
  maxPrice: number;
  duration: string;
  minRating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'AI Itineraries' | 'Bookings & Payments' | 'Creators';
  question: string;
  answer: string;
}
