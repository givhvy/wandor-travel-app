import React, { useState } from 'react';
import { MOCK_PRICING_PLANS } from '../../data/mockData';
import { Check, Sparkles, HelpCircle } from 'lucide-react';
import type { ViewMode } from '../../types';

interface PricingViewProps {
  onNavigate: (view: ViewMode) => void;
}

export const PricingView: React.FC<PricingViewProps> = ({ onNavigate }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <div className="min-h-screen bg-gray-50/50 py-16 px-6 md:px-12 font-sans">
      <div className="max-w-[1200px] mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-wandor-prompt text-xs font-bold uppercase tracking-widest bg-wandor-prompt/10 px-3.5 py-1.5 rounded-full inline-block">
            Simple, Transparent Pricing
          </span>
          <h1 className="text-3xl md:text-5xl font-medium text-gray-900 tracking-tight">
            Unlock Full Travel Freedom
          </h1>
          <p className="text-gray-500 text-sm md:text-base">
            Choose the plan that fits your travel style. Upgrade or cancel anytime with our 7-day money-back guarantee.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex items-center justify-center gap-3">
            <span
              className={`text-xs font-semibold ${
                billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-400'
              }`}
            >
              Monthly Billing
            </span>

            <button
              type="button"
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-8 bg-wandor-dark rounded-full p-1 border-none cursor-pointer transition-colors"
            >
              <div
                className={`w-6 h-6 bg-white rounded-full transition-transform shadow-sm ${
                  billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>

            <div className="flex items-center gap-1.5">
              <span
                className={`text-xs font-semibold ${
                  billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                Annual Billing
              </span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {MOCK_PRICING_PLANS.map((plan) => {
            const price = billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'border-wandor-prompt shadow-xl scale-105 z-10'
                    : 'border-gray-200 shadow-sm hover:shadow-md'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-wandor-prompt text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-xs text-gray-500 min-h-[36px] mb-6">{plan.description}</p>

                  <div className="mb-6 flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-gray-900">${price}</span>
                    <span className="text-xs text-gray-500">/ month</span>
                  </div>

                  <ul className="space-y-3 mb-8 list-none p-0 text-xs text-gray-700">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => alert(`Selected plan: ${plan.name}`)}
                  className={`w-full py-3.5 rounded-2xl text-xs font-semibold uppercase tracking-wider border-none cursor-pointer transition-all ${
                    plan.popular
                      ? 'bg-wandor-dark text-white hover:bg-gray-800 shadow-md'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {plan.ctaText}
                </button>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Matrix */}
        <div className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
          <h3 className="text-xl font-semibold text-gray-900 text-center">Feature Comparison Matrix</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Features</th>
                  <th className="py-3 px-4 font-semibold text-center">Explorer</th>
                  <th className="py-3 px-4 font-semibold text-center text-wandor-prompt">Pro</th>
                  <th className="py-3 px-4 font-semibold text-center">Local Creator</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr>
                  <td className="py-3.5 px-4 font-medium">Public Itinerary Browsing</td>
                  <td className="py-3.5 px-4 text-center">Basic</td>
                  <td className="py-3.5 px-4 text-center font-bold text-emerald-600">Full Access</td>
                  <td className="py-3.5 px-4 text-center font-bold text-emerald-600">Full Access</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">AI Customization Engine</td>
                  <td className="py-3.5 px-4 text-center">3 trips/mo</td>
                  <td className="py-3.5 px-4 text-center font-bold text-emerald-600">Unlimited</td>
                  <td className="py-3.5 px-4 text-center font-bold text-emerald-600">Unlimited</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">Offline Navigation & Maps</td>
                  <td className="py-3.5 px-4 text-center">Limited</td>
                  <td className="py-3.5 px-4 text-center font-bold text-emerald-600">Full GPS Offline</td>
                  <td className="py-3.5 px-4 text-center font-bold text-emerald-600">Full GPS Offline</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium">Creator Monetization & Selling</td>
                  <td className="py-3.5 px-4 text-center text-gray-400">—</td>
                  <td className="py-3.5 px-4 text-center text-gray-400">—</td>
                  <td className="py-3.5 px-4 text-center font-bold text-wandor-prompt">85% Revenue Share</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Support Help box */}
        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-wandor-prompt" />
            <div>
              <div className="text-sm font-semibold text-gray-900">Have questions about subscription or group licenses?</div>
              <div className="text-xs text-gray-600">Our traveler support team is available 24/7.</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('faqs')}
            className="px-5 py-2.5 bg-wandor-dark text-white rounded-xl font-semibold text-xs uppercase tracking-wider border-none cursor-pointer whitespace-nowrap"
          >
            Read FAQs
          </button>
        </div>
      </div>
    </div>
  );
};
