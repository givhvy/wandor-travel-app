import { useState } from 'react';
import type { ViewMode, Itinerary, Booking } from './types';
import { MOCK_ITINERARIES } from './data/mockData';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { MarketplaceView } from '@/components/Marketplace/MarketplaceView';
import { ItineraryDetailModal } from '@/components/Detail/ItineraryDetailModal';
import { AIPlannerView } from '@/components/AIPlanner/AIPlannerView';
import { PricingView } from '@/components/Pricing/PricingView';
import { FAQsView } from '@/components/FAQs/FAQsView';
import { CheckoutModal } from '@/components/Booking/CheckoutModal';
import { WishlistDrawer } from '@/components/User/WishlistDrawer';
import { BookingsDrawer } from '@/components/User/BookingsDrawer';
import { CheckCircle2 } from 'lucide-react';

export function App() {
  const [activeView, setActiveView] = useState<ViewMode>('home');
  const [selectedItinerary, setSelectedItinerary] = useState<Itinerary | null>(null);
  const [bookingItinerary, setBookingItinerary] = useState<Itinerary | null>(null);

  const [wishlistItems, setWishlistItems] = useState<Itinerary[]>([MOCK_ITINERARIES[0]]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isBookingsOpen, setIsBookingsOpen] = useState(false);

  const [aiInitialPrompt, setAiInitialPrompt] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleToggleWishlist = (itinerary: Itinerary) => {
    if (wishlistItems.some((item) => item.id === itinerary.id)) {
      setWishlistItems(wishlistItems.filter((item) => item.id !== itinerary.id));
      showToast(`Removed "${itinerary.title.slice(0, 24)}..." from Wishlist`);
    } else {
      setWishlistItems([...wishlistItems, itinerary]);
      showToast(`Saved "${itinerary.title.slice(0, 24)}..." to Wishlist`);
    }
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]);
    showToast(`Booking confirmed! Pass code: ${newBooking.bookingCode}`);
  };

  const handleOpenAIPlannerWithPrompt = (promptText: string) => {
    setAiInitialPrompt(promptText);
    setActiveView('ai-planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: ViewMode) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const wishlistIds = wishlistItems.map((item) => item.id);

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-wandor-text selection:bg-wandor-prompt selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-wandor-dark text-white px-5 py-3 rounded-2xl shadow-2xl border border-gray-700 flex items-center gap-3 animate-fadeIn text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      {activeView !== 'home' && (
        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          wishlistCount={wishlistItems.length}
          bookingsCount={bookings.length}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenBookings={() => setIsBookingsOpen(true)}
        />
      )}

      {/* Main View Renderer */}
      <main className="flex-1">
        {activeView === 'home' && (
          <Hero
            onNavigate={handleNavigate}
            onOpenAIPlannerWithPrompt={handleOpenAIPlannerWithPrompt}
            onSelectItinerary={(itin) => setSelectedItinerary(itin)}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {activeView === 'discover' && (
          <MarketplaceView
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectItinerary={(itin) => setSelectedItinerary(itin)}
            onOpenAIPlanner={() => handleNavigate('ai-planner')}
          />
        )}

        {activeView === 'ai-planner' && (
          <AIPlannerView
            initialPrompt={aiInitialPrompt}
            onSaveGeneratedItinerary={(customItin) => {
              handleToggleWishlist(customItin);
            }}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'pricing' && <PricingView onNavigate={handleNavigate} />}

        {activeView === 'faqs' && <FAQsView />}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Itinerary Detail Modal */}
      <ItineraryDetailModal
        itinerary={selectedItinerary}
        onClose={() => setSelectedItinerary(null)}
        isWishlisted={selectedItinerary ? wishlistIds.includes(selectedItinerary.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onBookNow={(itin) => {
          setSelectedItinerary(null);
          setBookingItinerary(itin);
        }}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        itinerary={bookingItinerary}
        onClose={() => setBookingItinerary(null)}
        onConfirmBooking={handleConfirmBooking}
      />

      {/* Drawers */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveWishlist={handleToggleWishlist}
        onSelectItinerary={(itin) => setSelectedItinerary(itin)}
      />

      <BookingsDrawer
        isOpen={isBookingsOpen}
        onClose={() => setIsBookingsOpen(false)}
        bookings={bookings}
      />
    </div>
  );
}

export default App;
