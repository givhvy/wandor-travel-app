import React, { useRef, useState } from 'react';
import type { ViewMode, Itinerary } from '../types';
import { MOCK_ITINERARIES, MOCK_DESTINATIONS } from '../data/mockData';
import { ItineraryCard } from './Marketplace/ItineraryCard';
import { Upload, ShieldCheck, ArrowRight } from 'lucide-react';

interface HeroProps {
  onNavigate: (view: ViewMode) => void;
  onOpenAIPlannerWithPrompt: (promptText: string) => void;
  onSelectItinerary: (itinerary: Itinerary) => void;
  wishlistIds: string[];
  onToggleWishlist: (itinerary: Itinerary) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigate,
  onOpenAIPlannerWithPrompt,
  onSelectItinerary,
  wishlistIds,
  onToggleWishlist,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [promptText, setPromptText] = useState(
    "I'm planning a 7-day trip to Japan in October. I love food, hidden cafes, scenic hikes, and want to avoid crowds...."
  );

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handlePlanMyTrip = () => {
    onOpenAIPlannerWithPrompt(promptText);
  };

  const featuredItineraries = MOCK_ITINERARIES.slice(0, 3);

  return (
    <div className="w-full">
      {/* Viewport Hero Section */}
      <section className="relative min-h-svh w-full overflow-hidden flex flex-col justify-between">
        {/* Background video (z-0) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
          src="https://pollen-batch-41236914.figma.site/_components/v2/f0ee2dae7671c170c34f12e31c4cb41418976c98/769c564298c132f7919405cd9f17c1b1231f341d.769c5642.mp4"
        />

        {/* Top gradient overlay (z-1) */}
        <div
          className="absolute inset-x-0 top-0 h-[687px] pointer-events-none z-[1]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* Content wrapper (z-2) */}
        <div className="relative z-[2] max-w-[1360px] mx-auto w-full">
          {/* Navigation bar */}
          <nav className="flex items-center justify-between px-6 md:px-20 pt-6 pb-4">
            {/* Left: wordmark */}
            <span
              onClick={() => onNavigate('home')}
              className="font-display text-[40px] max-md:text-[32px] text-black leading-none select-none cursor-pointer"
            >
              wandor
            </span>

            {/* Center: absolutely centered group */}
            <div className="absolute left-1/2 -translate-x-1/2 flex gap-8 max-md:hidden">
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="bg-transparent border-none cursor-pointer font-sans text-[15px] font-medium uppercase text-wandor-text tracking-[0.04em] transition-opacity hover:opacity-55"
              >
                Discover
              </button>
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="bg-transparent border-none cursor-pointer font-sans text-[15px] font-medium uppercase text-wandor-text tracking-[0.04em] transition-opacity hover:opacity-55"
              >
                Pricing
              </button>
              <button
                type="button"
                onClick={() => onNavigate('faqs')}
                className="bg-transparent border-none cursor-pointer font-sans text-[15px] font-medium uppercase text-wandor-text tracking-[0.04em] transition-opacity hover:opacity-55"
              >
                FAQs
              </button>
            </div>

            {/* Right: flex group */}
            <div className="flex items-center gap-8">
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="bg-transparent border-none cursor-pointer font-sans text-[15px] font-semibold uppercase text-[#292929] tracking-[0.04em] transition-opacity hover:opacity-55 max-md:hidden"
              >
                Login
              </button>
              <button
                type="button"
                onClick={handlePlanMyTrip}
                className="bg-wandor-dark text-[#fafafa] border-none cursor-pointer font-sans text-[15px] font-medium uppercase tracking-[0.04em] px-5 py-3.5 rounded-full transition-all hover:bg-[#333] active:scale-95"
              >
                Plan My Trip
              </button>
            </div>
          </nav>

          {/* Hero body */}
          <div className="flex flex-col items-center px-6 pt-16 pb-24 text-center">
            <h1 className="font-sans text-[clamp(40px,6vw,68px)] font-medium text-wandor-text leading-[1.05] tracking-[-0.04em] max-w-[820px] mb-5">
              Where will you go next?
            </h1>
            <p className="font-sans text-xl font-medium text-wandor-muted leading-relaxed max-w-[500px] mb-10">
              Tell our AI where you're going and what you love. We'll create a personalized itinerary for you.
            </p>

            {/* Liquid glass prompt card */}
            <div className="relative w-[701px] max-md:w-[calc(100vw-48px)] min-h-[208px] bg-white/[0.06] border-[3px] border-white rounded-[44px] shadow-[0_0_4px_0_rgba(0,0,0,0.15)] overflow-hidden backdrop-blur-[20px]">
              <textarea
                value={promptText}
                onChange={(e) => setPromptText(e.target.value)}
                className="absolute left-[29px] top-[57px] -translate-y-1/2 w-[609px] max-md:w-[calc(100%-58px)] font-sans text-xl max-md:text-[17px] font-medium text-wandor-prompt leading-relaxed break-words bg-transparent border-none focus:outline-none resize-none text-left"
              />

              <button
                type="button"
                onClick={handlePlanMyTrip}
                className="absolute bottom-[21px] right-[21px] w-[156px] h-14 bg-black border-none rounded-[44px] shadow-[0_0_2px_0_rgba(0,0,0,0.05)] cursor-pointer flex items-center justify-center font-sans text-base font-medium text-[#fafafa] uppercase tracking-[0.02em] transition-all hover:bg-[#333] active:scale-95"
              >
                Plan My Trip
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    setPromptText((prev) => prev + ` [Attached inspiration: ${e.target.files![0].name}]`);
                  }
                }}
              />

              <button
                type="button"
                onClick={handleUploadClick}
                aria-label="Upload inspiration"
                className="absolute left-[21px] top-[137px] w-11 h-11 bg-transparent border border-white/70 rounded-full cursor-pointer flex items-center justify-center backdrop-blur-[14px] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
              >
                <Upload className="w-[18px] h-[18px] text-wandor-text flex-shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator down */}
        <div className="relative z-10 text-center pb-6 text-xs text-gray-500 font-semibold uppercase tracking-widest animate-bounce">
          ↓ Scroll to Explore Marketplace
        </div>
      </section>

      {/* Featured Marketplace Section on Home */}
      <section className="bg-white py-20 px-6 md:px-12 font-sans border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto space-y-16">
          {/* Popular Destinations Chips */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-wandor-prompt text-xs font-bold uppercase tracking-widest">Trending Destinations</span>
                <h2 className="text-2xl md:text-4xl font-medium text-gray-900 mt-1">Explore Top Cities & Regions</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="hidden sm:flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-wandor-prompt hover:underline bg-transparent border-none cursor-pointer"
              >
                <span>View All Marketplace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {MOCK_DESTINATIONS.map((dest) => (
                <div
                  key={dest.id}
                  onClick={() => onNavigate('discover')}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/5] cursor-pointer shadow-sm hover:shadow-lg transition-all"
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end text-white">
                    <span className="text-xs font-medium text-amber-300">{dest.country}</span>
                    <span className="text-base font-semibold">{dest.name}</span>
                    <span className="text-[11px] text-gray-300 mt-0.5">{dest.itineraryCount} Itineraries</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Itineraries Grid */}
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-wandor-prompt text-xs font-bold uppercase tracking-widest">Curated Local Guides</span>
                <h2 className="text-2xl md:text-4xl font-medium text-gray-900 mt-1">Handcrafted Experience Passes</h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="px-5 py-2.5 bg-wandor-dark text-white rounded-full text-xs font-semibold uppercase tracking-wider border-none cursor-pointer hover:bg-gray-800 transition-colors"
              >
                Browse All Guides
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredItineraries.map((itinerary) => (
                <ItineraryCard
                  key={itinerary.id}
                  itinerary={itinerary}
                  isWishlisted={wishlistIds.includes(itinerary.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelect={onSelectItinerary}
                />
              ))}
            </div>
          </div>

          {/* Trust Banner */}
          <div className="bg-wandor-dark text-white rounded-3xl p-10 md:p-16 text-center space-y-6 relative overflow-hidden">
            <div className="max-w-2xl mx-auto space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 bg-wandor-prompt/20 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Local Hosts</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight">
                Built by Travelers, Powered by AI
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Join over 50,000 travelers exploring hidden cafes, secret alpine trails, and authentic dining spots without the crowds.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('ai-planner')}
                className="mt-4 px-8 py-4 bg-white text-black font-semibold text-xs uppercase tracking-widest rounded-full border-none cursor-pointer hover:bg-amber-300 transition-colors shadow-lg"
              >
                Generate Custom Itinerary Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
