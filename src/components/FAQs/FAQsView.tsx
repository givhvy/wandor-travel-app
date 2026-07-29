import React, { useState } from 'react';
import { MOCK_FAQS } from '../../data/mockData';
import { ChevronDown, Search, MessageSquare } from 'lucide-react';

export const FAQsView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const categories = ['All', 'General', 'AI Itineraries', 'Bookings & Payments', 'Creators'];

  const filteredFaqs = MOCK_FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-16 px-6 md:px-12 font-sans">
      <div className="max-w-3xl mx-auto space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-wandor-prompt text-xs font-bold uppercase tracking-widest bg-wandor-prompt/10 px-3.5 py-1.5 rounded-full inline-block">
            Frequently Asked Questions
          </span>
          <h1 className="text-3xl md:text-5xl font-medium text-gray-900 tracking-tight">
            How Wandor Works
          </h1>
          <p className="text-gray-500 text-sm md:text-base">
            Find instant answers to common questions about our AI itineraries, creator guides, offline navigation, and refund policies.
          </p>
        </div>

        {/* Search & Categories */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search FAQs (e.g. offline, refund, AI, creators)..."
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-wandor-prompt shadow-sm"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all border-none cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-wandor-dark text-white shadow-sm'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Accordion list */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 border-none bg-transparent cursor-pointer font-sans"
                >
                  <span className="font-semibold text-sm md:text-base text-gray-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-wandor-prompt' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-0 text-xs md:text-sm text-gray-600 leading-relaxed border-t border-gray-50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact Support CTA */}
        <div className="bg-white p-6 rounded-3xl border border-gray-200 text-center space-y-3 shadow-sm">
          <div className="w-12 h-12 bg-wandor-prompt/10 text-wandor-prompt rounded-full flex items-center justify-center mx-auto">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Still have questions?</h3>
          <p className="text-gray-500 text-xs max-w-sm mx-auto">
            Can't find the answer you're looking for? Reach out to our traveler support team anytime.
          </p>
          <button
            type="button"
            onClick={() => alert('Support request sent! We will reply within 1 hour.')}
            className="px-6 py-3 bg-wandor-dark text-white rounded-full text-xs font-semibold uppercase tracking-wider border-none cursor-pointer hover:bg-gray-800 transition-colors"
          >
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};
