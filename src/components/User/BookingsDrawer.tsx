import React from 'react';
import type { Booking } from '../../types';
import { X, Ticket, Download, Calendar, MapPin } from 'lucide-react';

interface BookingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
}

export const BookingsDrawer: React.FC<BookingsDrawerProps> = ({
  isOpen,
  onClose,
  bookings,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm flex justify-end font-sans animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl border-l border-gray-200">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ticket className="w-5 h-5 text-wandor-prompt" />
            <h3 className="font-semibold text-lg text-gray-900">My Booked Trips</h3>
            <span className="bg-gray-100 text-gray-700 text-xs font-bold px-2 py-0.5 rounded-full">
              {bookings.length}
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
          {bookings.length > 0 ? (
            bookings.map((b) => (
              <div
                key={b.id}
                className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full">
                    {b.status}
                  </span>
                  <span className="font-mono text-xs text-gray-500 font-bold">{b.bookingCode}</span>
                </div>

                <div className="flex gap-3 items-center">
                  <img
                    src={b.coverImage}
                    alt={b.itineraryTitle}
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="text-xs font-semibold text-gray-900 line-clamp-1">
                      {b.itineraryTitle}
                    </h4>
                    <div className="text-[11px] text-gray-500 mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-wandor-prompt" />
                      <span>{b.destination}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span>{b.startDate}</span>
                  </div>
                  <span className="font-bold text-gray-900">${b.totalPrice}</span>
                </div>

                <button
                  type="button"
                  onClick={() => alert(`Downloading offline map pass for ${b.bookingCode}...`)}
                  className="w-full py-2 bg-wandor-dark text-white rounded-xl text-xs font-semibold uppercase tracking-wider border-none cursor-pointer flex items-center justify-center gap-1.5 hover:bg-gray-800 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>Download Offline App Pass</span>
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-gray-400 space-y-3">
              <Ticket className="w-10 h-10 mx-auto text-gray-300" />
              <p className="text-sm font-medium">No booked itineraries yet.</p>
              <p className="text-xs text-gray-400">
                Browse the marketplace and book a guide pass to start your journey.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
