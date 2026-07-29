import React, { useState } from 'react';
import type { Itinerary } from '../../types';
import { X, Star, Clock, MapPin, CheckCircle, ShieldCheck, Heart, Share2, Sparkles } from 'lucide-react';

interface ItineraryDetailModalProps {
  itinerary: Itinerary | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (itinerary: Itinerary) => void;
  onBookNow: (itinerary: Itinerary) => void;
}

export const ItineraryDetailModal: React.FC<ItineraryDetailModalProps> = ({
  itinerary,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onBookNow,
}) => {
  const [activeDay, setActiveDay] = useState<number>(1);

  if (!itinerary) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex justify-center p-4 sm:p-6 md:p-10 animate-fadeIn font-sans">
      <div className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col my-auto max-h-[90vh]">
        {/* Top Header / Sticky Bar */}
        <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="bg-wandor-prompt/10 text-wandor-prompt text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              {itinerary.category}
            </span>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              {itinerary.destination}, {itinerary.country}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleWishlist(itinerary)}
              className="p-2 rounded-full hover:bg-gray-100 border-none bg-transparent cursor-pointer transition-colors"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
            </button>
            <button
              type="button"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: itinerary.title, url: window.location.href });
                } else {
                  alert('Trip link copied to clipboard!');
                }
              }}
              className="p-2 rounded-full hover:bg-gray-100 border-none bg-transparent cursor-pointer transition-colors"
            >
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 border-none bg-transparent cursor-pointer transition-colors"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Content */}
        <div className="overflow-y-auto p-6 md:p-8 space-y-8">
          {/* Main Title & Hero Banner */}
          <div className="space-y-4">
            <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 leading-tight">
              {itinerary.title}
            </h1>

            {/* Meta bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 border-y border-gray-100 py-3">
              <div className="flex items-center gap-1.5 font-bold text-gray-900">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{itinerary.rating}</span>
                <span className="text-gray-400 font-normal">({itinerary.reviewCount} reviews)</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1 font-medium">
                <Clock className="w-4 h-4 text-wandor-prompt" />
                <span>{itinerary.durationDays} Days / {itinerary.durationDays - 1} Nights</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-2">
                <img src={itinerary.creator.avatar} alt={itinerary.creator.name} className="w-5 h-5 rounded-full object-cover" />
                <span className="font-semibold">{itinerary.creator.name}</span>
                {itinerary.creator.verified && <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />}
              </div>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-2xl overflow-hidden h-72">
              <img
                src={itinerary.coverImage}
                alt={itinerary.title}
                className="md:col-span-2 w-full h-full object-cover"
              />
              <div className="hidden md:flex flex-col gap-3 h-full">
                {itinerary.galleryImages.slice(0, 2).map((img, idx) => (
                  <img key={idx} src={img} alt="Gallery" className="w-full h-1/2 object-cover rounded-xl" />
                ))}
              </div>
            </div>
          </div>

          {/* Grid Layout: Description & Included vs Sticky Booking Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {/* Overview */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Trip Overview</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{itinerary.description}</p>
              </div>

              {/* Highlights */}
              <div className="bg-amber-50/50 p-5 rounded-2xl border border-amber-100 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-wandor-prompt flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Key Trip Highlights</span>
                </h4>
                <ul className="space-y-2 text-xs md:text-sm text-gray-700 list-none p-0">
                  {itinerary.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-wandor-prompt mt-2 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Day-by-Day Interactive Timeline */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Day-by-Day Itinerary Schedule</h3>
                  <span className="text-xs text-gray-500 font-medium">Select a day to preview</span>
                </div>

                {itinerary.itineraryDays.length > 0 ? (
                  <div className="space-y-4">
                    {/* Day selector tabs */}
                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                      {itinerary.itineraryDays.map((d) => (
                        <button
                          key={d.day}
                          type="button"
                          onClick={() => setActiveDay(d.day)}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border-none cursor-pointer ${
                            activeDay === d.day
                              ? 'bg-wandor-dark text-white shadow-sm'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          Day {d.day}
                        </button>
                      ))}
                    </div>

                    {/* Active Day Content */}
                    {itinerary.itineraryDays
                      .filter((d) => d.day === activeDay)
                      .map((dayData) => (
                        <div key={dayData.day} className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
                          <h4 className="text-sm font-semibold text-gray-900 border-b border-gray-200 pb-2">
                            Day {dayData.day}: {dayData.title}
                          </h4>
                          <div className="space-y-3">
                            {dayData.activities.map((act) => (
                              <div key={act.id} className="bg-white p-3.5 rounded-xl border border-gray-100 flex items-start gap-3">
                                <div className="bg-wandor-prompt/10 text-wandor-prompt px-2.5 py-1 rounded-md text-[11px] font-bold whitespace-nowrap">
                                  {act.time}
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-gray-900">{act.name}</div>
                                  <div className="text-xs text-gray-500 mt-0.5">{act.description}</div>
                                  <div className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                                    <MapPin className="w-3 h-3" />
                                    <span>{act.location}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-2xl text-center text-xs text-gray-500">
                    Full detailed day schedule unlocked immediately upon purchasing the guide pass.
                  </div>
                )}
              </div>

              {/* Included Perks */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">What's Included</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {itinerary.includes.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2.5 bg-gray-50 p-3 rounded-xl border border-gray-100 text-xs text-gray-700">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Sticky Booking Card */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-lg space-y-6 sticky top-24">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold block">Full Guide Access</span>
                    <span className="text-3xl font-bold text-gray-900">${itinerary.price}</span>
                    <span className="text-xs text-gray-500"> / itinerary pass</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">Instant Download</span>
                  </div>
                </div>

                <div className="space-y-3 pt-2 text-xs text-gray-600 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span>Creator</span>
                    <span className="font-semibold text-gray-900">{itinerary.creator.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Format</span>
                    <span className="font-semibold text-gray-900">Interactive Offline App & Maps</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Guarantee</span>
                    <span className="font-semibold text-gray-900">7-Day Money Back</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onBookNow(itinerary)}
                  className="w-full bg-wandor-dark text-white py-4 rounded-2xl font-semibold text-sm uppercase tracking-wider cursor-pointer hover:bg-gray-800 transition-all active:scale-95 shadow-md flex items-center justify-center gap-2 border-none"
                >
                  <Clock className="w-4 h-4 text-wandor-prompt" />
                  <span>Book This Itinerary</span>
                </button>

                <p className="text-[11px] text-gray-400 text-center">
                  🔒 Secure checkout powered by Wandor Payments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
