import React, { useState } from 'react';
import type { ViewMode } from '../types';
import { Heart, Compass, Sparkles, Tag, HelpCircle, Ticket, Menu, X, Search } from 'lucide-react';

interface NavbarProps {
  activeView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  wishlistCount: number;
  bookingsCount: number;
  onOpenWishlist: () => void;
  onOpenBookings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  wishlistCount,
  bookingsCount,
  onOpenWishlist,
  onOpenBookings,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: ViewMode; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'ai-planner', label: 'AI Planner', icon: Sparkles },
    { id: 'pricing', label: 'Pricing', icon: Tag },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-gray-100/80 transition-all">
      <nav className="max-w-[1360px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 bg-transparent border-none cursor-pointer group text-left"
        >
          <span className="font-display text-3xl md:text-4xl text-black leading-none select-none tracking-tight">
            wandor
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-sans font-semibold uppercase bg-wandor-prompt/10 text-wandor-prompt rounded-full border border-wandor-prompt/20">
            Marketplace
          </span>
        </button>

        {/* Center Desktop Links */}
        <div className="hidden lg:flex items-center gap-1 bg-gray-100/60 p-1.5 rounded-full border border-gray-200/50">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full font-sans text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border-none ${
                  isActive
                    ? 'bg-wandor-dark text-white shadow-sm'
                    : 'text-gray-600 hover:text-black hover:bg-white/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-wandor-prompt' : 'text-gray-400'}`} />
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Wishlist Button */}
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="Wishlist"
            className="relative p-2.5 rounded-full text-gray-700 hover:bg-gray-100 transition-colors border-none bg-transparent cursor-pointer"
          >
            <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Bookings / My Trips Button */}
          <button
            type="button"
            onClick={onOpenBookings}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full border border-gray-200 hover:border-gray-300 text-gray-700 hover:bg-gray-50 text-xs font-semibold uppercase tracking-wider transition-all bg-white cursor-pointer"
          >
            <Ticket className="w-4 h-4 text-wandor-prompt" />
            <span>My Trips</span>
            {bookingsCount > 0 && (
              <span className="bg-wandor-dark text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {bookingsCount}
              </span>
            )}
          </button>

          {/* Plan My Trip CTA */}
          <button
            type="button"
            onClick={() => onNavigate('ai-planner')}
            className="bg-wandor-dark text-white border-none cursor-pointer font-sans text-xs font-semibold uppercase tracking-widest px-5 py-3 rounded-full transition-all hover:bg-gray-800 active:scale-95 shadow-sm flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span className="hidden sm:inline">AI Trip Builder</span>
            <span className="sm:hidden">Plan</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 border-none bg-transparent cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-6 pt-2 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-sans text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer border-none text-left ${
                  isActive
                    ? 'bg-wandor-dark text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                onOpenBookings();
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 border-none bg-transparent cursor-pointer"
            >
              <Ticket className="w-4 h-4 text-wandor-prompt" />
              <span>My Booked Trips ({bookingsCount})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
