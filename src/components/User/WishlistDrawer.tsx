import React from 'react';
import type { Itinerary } from '../../types';
import { X, Heart, ArrowUpRight, Trash2 } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Itinerary[];
  onRemoveWishlist: (itinerary: Itinerary) => void;
  onSelectItinerary: (itinerary: Itinerary) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveWishlist,
  onSelectItinerary,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm flex justify-end font-sans animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-l border-gray-200">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            <h3 className="font-semibold text-lg text-gray-900">Saved Wishlist</h3>
            <span className="bg-gray-100 text-gray-700 text-xs font-bold px-2 py-0.5 rounded-full">
              {wishlistItems.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 border-none bg-transparent cursor-pointer"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlistItems.length > 0 ? (
            wishlistItems.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex gap-4 items-center justify-between"
              >
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h4 className="text-xs font-semibold text-gray-900 line-clamp-1">{item.title}</h4>
                  <div className="text-[11px] text-gray-500 mt-0.5">
                    {item.destination} • ${item.price}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectItinerary(item);
                      onClose();
                    }}
                    className="text-[11px] font-bold text-wandor-prompt hover:underline mt-1 bg-transparent border-none p-0 cursor-pointer flex items-center gap-0.5"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveWishlist(item)}
                  className="p-2 text-gray-400 hover:text-red-500 border-none bg-transparent cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-400 space-y-3">
              <Heart className="w-10 h-10 mx-auto text-gray-300" />
              <p className="text-sm font-medium">Your wishlist is empty.</p>
              <p className="text-xs text-gray-400">
                Click the heart icon on any itinerary to save it for later.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
