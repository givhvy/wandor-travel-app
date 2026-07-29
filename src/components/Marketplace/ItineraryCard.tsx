import React from 'react';
import type { Itinerary } from '../../types';
import { Heart, Star, Clock, MapPin, CheckCircle, ArrowUpRight } from 'lucide-react';

interface ItineraryCardProps {
  itinerary: Itinerary;
  isWishlisted: boolean;
  onToggleWishlist: (itinerary: Itinerary) => void;
  onSelect: (itinerary: Itinerary) => void;
}

export const ItineraryCard: React.FC<ItineraryCardProps> = ({
  itinerary,
  isWishlisted,
  onToggleWishlist,
  onSelect,
}) => {
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Image Banner */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100 cursor-pointer" onClick={() => onSelect(itinerary)}>
        <img
          src={itinerary.coverImage}
          alt={itinerary.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Category Pill */}
        <span className="absolute top-4 left-4 bg-black/65 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
          {itinerary.category}
        </span>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(itinerary);
          }}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center border-none cursor-pointer hover:scale-110 active:scale-95 transition-transform shadow-sm"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
        </button>

        {/* Location & Duration Overlay */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-medium">
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-wandor-prompt" />
            <span>{itinerary.destination}</span>
          </div>
          <div className="flex items-center gap-1 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>{itinerary.durationDays} Days</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Creator info */}
          <div className="flex items-center gap-2 mb-3">
            <img
              src={itinerary.creator.avatar}
              alt={itinerary.creator.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span className="text-xs font-semibold text-gray-700">{itinerary.creator.name}</span>
            {itinerary.creator.verified && (
              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />
            )}
            <div className="ml-auto flex items-center gap-1 text-xs font-bold text-gray-900">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{itinerary.rating}</span>
              <span className="text-gray-400 font-normal">({itinerary.reviewCount})</span>
            </div>
          </div>

          {/* Title */}
          <h3
            onClick={() => onSelect(itinerary)}
            className="font-sans text-base font-semibold text-gray-900 leading-snug mb-2 group-hover:text-wandor-prompt transition-colors cursor-pointer line-clamp-2"
          >
            {itinerary.title}
          </h3>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {itinerary.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer info: Price & CTA */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
          <div>
            <span className="text-xs text-gray-400 block font-sans">Full Guide Pass</span>
            <span className="text-lg font-bold text-gray-900">${itinerary.price}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(itinerary)}
            className="flex items-center gap-1 px-4 py-2 rounded-full bg-gray-900 text-white text-xs font-semibold uppercase tracking-wider hover:bg-wandor-prompt transition-colors cursor-pointer border-none"
          >
            <span>View Trip</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
