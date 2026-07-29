import React from 'react';
import type { ViewMode } from '../types';
import { Sparkles, Globe, Shield, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-wandor-dark text-white border-t border-gray-800 pt-16 pb-12 px-6 md:px-12 font-sans">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-gray-800/80">
        {/* Brand info */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <span className="font-display text-4xl text-white select-none">wandor</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            AI-powered travel itineraries meets curated local guides. Crafting personalized, crowd-free travel experiences worldwide.
          </p>
          <div className="flex items-center gap-4 text-gray-400 text-xs pt-2">
            <div className="flex items-center gap-1">
              <Globe className="w-4 h-4 text-wandor-prompt" />
              <span>Global Support</span>
            </div>
            <div className="flex items-center gap-1">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Verified Creators</span>
            </div>
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest text-gray-400 mb-4">
            Marketplace
          </h4>
          <ul className="space-y-2.5 text-sm text-gray-300 list-none p-0">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                Top Rated Itineraries
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                Hidden Gem Guides
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                Japan Coffee Trails
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                Amalfi Coast Hike & Wine
              </button>
            </li>
          </ul>
        </div>

        {/* Platform Links */}
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest text-gray-400 mb-4">
            Platform
          </h4>
          <ul className="space-y-2.5 text-sm text-gray-300 list-none p-0">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('ai-planner')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-wandor-prompt" />
                <span>AI Trip Generator</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                Pricing & Membership
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                Become a Local Host
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('faqs')}
                className="bg-transparent border-none p-0 text-gray-300 hover:text-white cursor-pointer transition-colors"
              >
                Help & FAQs
              </button>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold text-xs uppercase tracking-widest text-gray-400 mb-4">
            Stay Inspired
          </h4>
          <p className="text-gray-400 text-xs mb-3">
            Get weekly hidden travel gems & early access to creator drops.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to Wandor!');
            }}
            className="flex flex-col gap-2"
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="bg-gray-900 border border-gray-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-wandor-prompt"
            />
            <button
              type="submit"
              className="bg-wandor-prompt text-white border-none rounded-lg py-2.5 font-semibold text-xs uppercase tracking-wider cursor-pointer hover:bg-amber-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-[1360px] mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
        <p>© {new Date().getFullYear()} Wandor Inc. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for travelers worldwide.
        </p>
      </div>
    </footer>
  );
};
