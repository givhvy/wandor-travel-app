import React, { useState } from 'react';
import type { Itinerary, Booking } from '../../types';
import { MOCK_ADD_ONS } from '../../data/mockData';
import { X, Calendar, Users, CheckCircle2, CreditCard, Ticket } from 'lucide-react';

interface CheckoutModalProps {
  itinerary: Itinerary | null;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  itinerary,
  onClose,
  onConfirmBooking,
}) => {
  const [startDate, setStartDate] = useState('2026-10-12');
  const [travelers, setTravelers] = useState(2);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['addon-esim']);
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  if (!itinerary) return null;

  const toggleAddOn = (id: string) => {
    if (selectedAddOns.includes(id)) {
      setSelectedAddOns(selectedAddOns.filter((a) => a !== id));
    } else {
      setSelectedAddOns([...selectedAddOns, id]);
    }
  };

  const addOnsTotal = selectedAddOns.reduce((sum, addOnId) => {
    const found = MOCK_ADD_ONS.find((a) => a.id === addOnId);
    return sum + (found ? found.price : 0);
  }, 0);

  const basePrice = itinerary.price;
  const totalPrice = basePrice + addOnsTotal;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const newBooking: Booking = {
        id: `book-${Date.now()}`,
        itineraryId: itinerary.id,
        itineraryTitle: itinerary.title,
        destination: itinerary.destination,
        coverImage: itinerary.coverImage,
        startDate: startDate,
        travelers: travelers,
        addOns: selectedAddOns.map((id) => MOCK_ADD_ONS.find((a) => a.id === id)?.name || id),
        totalPrice: totalPrice,
        status: 'Confirmed',
        bookedAt: new Date().toLocaleDateString(),
        bookingCode: `WNDR-${Math.floor(100000 + Math.random() * 900000)}`,
      };
      onConfirmBooking(newBooking);
      setConfirmedBooking(newBooking);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex justify-center items-center p-4 font-sans animate-fadeIn">
      <div className="relative bg-white w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100 p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2 text-wandor-prompt font-bold text-xs uppercase tracking-wider">
            <Ticket className="w-4 h-4" />
            <span>Guide Access Checkout</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 border-none bg-transparent cursor-pointer"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {!confirmedBooking ? (
          <>
            {/* Summary card */}
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-200">
              <img
                src={itinerary.coverImage}
                alt={itinerary.title}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h4 className="text-sm font-semibold text-gray-900 line-clamp-1">{itinerary.title}</h4>
                <div className="text-xs text-gray-500 mt-0.5">
                  {itinerary.durationDays} Days • Creator: {itinerary.creator.name}
                </div>
                <div className="text-xs font-bold text-gray-900 mt-1">${itinerary.price} Guide Pass</div>
              </div>
            </div>

            {/* Travel Date & Guests */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-wandor-prompt" />
                  <span>Start Date</span>
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold text-gray-900 focus:outline-none focus:border-wandor-prompt"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-wandor-prompt" />
                  <span>Travelers</span>
                </label>
                <div className="flex items-center justify-between p-2 bg-gray-50 border border-gray-200 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setTravelers(Math.max(1, travelers - 1))}
                    className="w-7 h-7 bg-white rounded-lg border border-gray-200 font-bold text-xs cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold text-gray-900">{travelers} Guests</span>
                  <button
                    type="button"
                    onClick={() => setTravelers(travelers + 1)}
                    className="w-7 h-7 bg-white rounded-lg border border-gray-200 font-bold text-xs cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Optional Add-ons */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
                Optional Experiences & Add-ons
              </label>
              <div className="space-y-2">
                {MOCK_ADD_ONS.map((addon) => {
                  const isChecked = selectedAddOns.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddOn(addon.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isChecked
                          ? 'border-wandor-prompt bg-amber-50/40'
                          : 'border-gray-200 bg-white hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="accent-wandor-prompt"
                        />
                        <div>
                          <div className="text-xs font-semibold text-gray-900">{addon.name}</div>
                          <div className="text-[11px] text-gray-500">{addon.description}</div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price breakdown */}
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Base Guide Pass</span>
                <span className="font-semibold text-gray-900">${basePrice}</span>
              </div>
              {addOnsTotal > 0 && (
                <div className="flex justify-between">
                  <span>Selected Add-ons</span>
                  <span className="font-semibold text-gray-900">+${addOnsTotal}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t border-gray-200">
                <span>Total Due Now</span>
                <span className="text-wandor-prompt">${totalPrice}</span>
              </div>
            </div>

            {/* Pay CTA */}
            <button
              type="button"
              disabled={isProcessing}
              onClick={handlePay}
              className="w-full bg-wandor-dark text-white py-4 rounded-2xl font-semibold text-sm uppercase tracking-wider border-none cursor-pointer hover:bg-gray-800 transition-all shadow-md flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <span>Confirming Order...</span>
              ) : (
                <>
                  <CreditCard className="w-4 h-4 text-amber-300" />
                  <span>Pay ${totalPrice} & Unlock Access</span>
                </>
              )}
            </button>
          </>
        ) : (
          /* Confirmation Screen */
          <div className="text-center py-6 space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase px-3 py-1 rounded-full">
                Booking Confirmed
              </span>
              <h2 className="text-2xl font-semibold text-gray-900 mt-3">You're All Set!</h2>
              <p className="text-xs text-gray-500 mt-1">
                Your interactive itinerary guide and offline map access pass are now ready in your Wandor account.
              </p>
            </div>

            {/* Ticket Box */}
            <div className="bg-wandor-dark text-white p-6 rounded-2xl border border-gray-800 text-left space-y-3">
              <div className="flex items-center justify-between text-xs text-gray-400 border-b border-gray-800 pb-3">
                <span>Booking Pass ID</span>
                <span className="font-mono text-amber-300 font-bold">{confirmedBooking.bookingCode}</span>
              </div>
              <div className="text-sm font-semibold">{confirmedBooking.itineraryTitle}</div>
              <div className="text-xs text-gray-300">
                Start Date: {confirmedBooking.startDate} • {confirmedBooking.travelers} Guests
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 bg-wandor-prompt text-white rounded-2xl font-semibold text-xs uppercase tracking-wider border-none cursor-pointer hover:bg-amber-700 transition-colors"
            >
              View In My Booked Trips
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
