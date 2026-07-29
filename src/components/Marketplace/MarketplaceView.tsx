import React, { useState, useMemo } from 'react';
import type { Itinerary } from '../../types';
import { MOCK_ITINERARIES } from '../../data/mockData';
import { ItineraryCard } from './ItineraryCard';
import { Search, Filter, SlidersHorizontal, Sparkles, RefreshCw } from 'lucide-react';

interface MarketplaceViewProps {
  wishlistIds: string[];
  onToggleWishlist: (itinerary: Itinerary) => void;
  onSelectItinerary: (itinerary: Itinerary) => void;
  onOpenAIPlanner: () => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  wishlistIds,
  onToggleWishlist,
  onSelectItinerary,
  onOpenAIPlanner,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(300);
  const [durationFilter, setDurationFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'rating' | 'price-asc' | 'price-desc'>('rating');

  const categories = [
    'All',
    'Hidden Gems',
    'Food & Coffee',
    'Scenic Hikes',
    'Culture',
    'Nightlife',
  ];

  const filteredItineraries = useMemo(() => {
    return MOCK_ITINERARIES.filter((item) => {
      // Search match
      const matchesSearch =
        searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Category match
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;

      // Price match
      const matchesPrice = item.price <= maxPrice;

      // Duration match
      let matchesDuration = true;
      if (durationFilter === 'short') matchesDuration = item.durationDays <= 5;
      if (durationFilter === 'medium') matchesDuration = item.durationDays > 5 && item.durationDays <= 8;
      if (durationFilter === 'long') matchesDuration = item.durationDays > 8;

      return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });
  }, [searchQuery, selectedCategory, maxPrice, durationFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(300);
    setDurationFilter('all');
    setSortBy('rating');
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6 md:px-12 font-sans">
      <div className="max-w-[1360px] mx-auto space-y-10">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
          <div>
            <div className="flex items-center gap-2 text-wandor-prompt text-xs font-bold uppercase tracking-widest mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Curated Travel Experiences</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-medium text-gray-900 tracking-tight">
              Discover Itineraries
            </h1>
            <p className="text-gray-500 text-sm md:text-base mt-2 max-w-xl">
              Handcrafted travel guides written by local photographers, foodies, and experts. Download offline or tweak with AI.
            </p>
          </div>

          {/* AI Banner Callout */}
          <button
            type="button"
            onClick={onOpenAIPlanner}
            className="flex items-center gap-3 bg-wandor-dark text-white p-4 rounded-2xl border-none cursor-pointer hover:bg-gray-800 transition-all text-left group shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-wandor-prompt/20 flex items-center justify-center text-wandor-prompt group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">Need something custom?</div>
              <div className="text-sm font-semibold">Generate AI Itinerary →</div>
            </div>
          </button>
        </div>

        {/* Toolbar & Filters */}
        <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="md:col-span-6 relative">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, country, or tag (e.g. Japan, Coffee, Hikes)..."
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-wandor-prompt focus:bg-white transition-all"
              />
            </div>

            {/* Duration Filter */}
            <div className="md:col-span-3">
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-700 focus:outline-none focus:border-wandor-prompt cursor-pointer"
              >
                <option value="all">Any Duration</option>
                <option value="short">1 - 5 Days</option>
                <option value="medium">6 - 8 Days</option>
                <option value="long">9+ Days</option>
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full py-3 px-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-700 focus:outline-none focus:border-wandor-prompt cursor-pointer"
              >
                <option value="rating">Sort: Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Categories & Price slider */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-4 border-t border-gray-100">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
              <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border-none cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-wandor-prompt text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Price Slider */}
            <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-2xl border border-gray-100">
              <SlidersHorizontal className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-semibold text-gray-700 whitespace-nowrap">
                Max Price: ${maxPrice}
              </span>
              <input
                type="range"
                min="50"
                max="300"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-28 accent-wandor-prompt cursor-pointer"
              />
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-[11px] text-gray-400 hover:text-black flex items-center gap-1 bg-transparent border-none cursor-pointer ml-2"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>
          </div>
        </div>

        {/* Results grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-semibold text-gray-500">
              Showing {filteredItineraries.length} itinerary guides
            </span>
          </div>

          {filteredItineraries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItineraries.map((itinerary) => (
                <ItineraryCard
                  key={itinerary.id}
                  itinerary={itinerary}
                  isWishlisted={wishlistIds.includes(itinerary.id)}
                  onToggleWishlist={onToggleWishlist}
                  onSelect={onSelectItinerary}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-gray-200 text-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">No itineraries found</h3>
              <p className="text-gray-500 text-sm max-w-md mx-auto">
                Try adjusting your search query, price slider, or filters to find travel guides.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-wandor-dark text-white rounded-full text-xs font-semibold uppercase tracking-wider border-none cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
