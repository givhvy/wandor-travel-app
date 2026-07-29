import React, { useState } from 'react';
import type { Itinerary, ViewMode } from '../../types';
import { Sparkles, Compass, MapPin, Calendar, Users, DollarSign, Check, ArrowRight, Loader2, Bookmark } from 'lucide-react';

interface AIPlannerViewProps {
  initialPrompt?: string;
  onSaveGeneratedItinerary: (itinerary: Itinerary) => void;
  onNavigate: (view: ViewMode) => void;
}

export const AIPlannerView: React.FC<AIPlannerViewProps> = ({
  initialPrompt = '',
  onSaveGeneratedItinerary,
  onNavigate,
}) => {
  const [destination, setDestination] = useState('Kyoto, Japan');
  const [duration, setDuration] = useState('7');
  const [companions, setCompanions] = useState('Couple');
  const [budget, setBudget] = useState('Moderate');
  const [prompt, setPrompt] = useState(
    initialPrompt ||
      "I'm planning a 7-day trip to Japan in October. I love food, hidden cafes, scenic hikes, and want to avoid crowds...."
  );
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Foodie',
    'Hidden Cafes',
    'Scenic Hikes',
    'Culture',
  ]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [generatedItinerary, setGeneratedItinerary] = useState<Itinerary | null>(null);

  const interestOptions = [
    'Foodie',
    'Hidden Cafes',
    'Scenic Hikes',
    'Crowd Free',
    'Culture',
    'Nightlife',
    'Art & Vintage',
    'Wellness & Spa',
    'Hot Springs',
  ];

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerationStep(1);

    setTimeout(() => {
      setGenerationStep(2);
    }, 1200);

    setTimeout(() => {
      setGenerationStep(3);
    }, 2400);

    setTimeout(() => {
      setIsGenerating(false);
      const customItinerary: Itinerary = {
        id: `ai-custom-${Date.now()}`,
        title: `${duration}-Day Custom AI Trip: ${destination}`,
        destination: destination,
        country: 'Custom Destination',
        durationDays: Number(duration),
        price: 99,
        rating: 5.0,
        reviewCount: 1,
        category: 'Hidden Gems',
        tags: selectedInterests,
        creator: {
          name: 'Wandor AI Engine 4.0',
          avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop',
          role: 'Generative Travel Agent',
          verified: true,
          rating: 5.0,
        },
        coverImage:
          'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop',
        galleryImages: [
          'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop',
        ],
        highlights: [
          'Curated based on your preferences: ' + selectedInterests.join(', '),
          'Optimized daily routes minimizing transit & avoiding crowds',
          'Hidden local spot recommendations verified by Wandor hosts',
        ],
        includes: [
          'Custom offline interactive map',
          'Export to Apple Maps / Google Maps',
          'Live AI trip assistant support',
        ],
        description: `Custom generated ${duration}-day itinerary tailored specifically to your prompt: "${prompt}". Includes crowd-free morning trails, local cafe stops, and hand-picked food venues.`,
        itineraryDays: [
          {
            day: 1,
            title: 'Arrival & Neighborhood Discovery',
            activities: [
              {
                id: 'ai-a1',
                time: '10:00 AM',
                name: 'Morning Artisanal Coffee & Pastry',
                description: 'Hidden roastery recommendation based on your interest in hidden cafes.',
                category: 'Cafe',
                location: destination + ' City Center',
              },
              {
                id: 'ai-a2',
                time: '02:00 PM',
                name: 'Scenic Off-Grid Walking Loop',
                description: 'Tranquil walk avoiding major tourist corridors.',
                category: 'Hike',
                location: destination + ' Scenic Trail',
              },
              {
                id: 'ai-a3',
                time: '07:00 PM',
                name: 'Local Chef Dining Experience',
                description: 'Intimate dining spot featuring fresh seasonal specialties.',
                category: 'Food',
                location: destination + ' Dining District',
              },
            ],
          },
          {
            day: 2,
            title: 'Deep Culture & Hidden Gems',
            activities: [
              {
                id: 'ai-b1',
                time: '09:00 AM',
                name: 'Early Bird Temple or Landmark Visit',
                description: 'Beat the afternoon rush with early access.',
                category: 'Culture',
                location: destination + ' Historic Quarter',
              },
            ],
          },
        ],
      };
      setGeneratedItinerary(customItinerary);
    }, 3600);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-6 md:px-12 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-wandor-prompt/10 text-wandor-prompt px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-wandor-prompt animate-spin" />
            <span>AI Itinerary Builder</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-medium text-gray-900 tracking-tight">
            Create Your Custom Dream Trip
          </h1>
          <p className="text-gray-500 text-sm md:text-base max-w-lg mx-auto">
            Tell our AI where you want to go, who you're traveling with, and what you love. We'll generate a personalized schedule in seconds.
          </p>
        </div>

        {!generatedItinerary ? (
          /* Form Card */
          <div className="bg-white p-6 md:p-10 rounded-3xl border border-gray-200 shadow-md space-y-6">
            {/* Parameters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Destination */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-wandor-prompt" />
                  <span>Where are you going?</span>
                </label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Tokyo & Kyoto, Amalfi Coast, Bali"
                  className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:outline-none focus:border-wandor-prompt focus:bg-white"
                />
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-wandor-prompt" />
                  <span>Trip Duration (Days)</span>
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:outline-none focus:border-wandor-prompt cursor-pointer"
                >
                  <option value="3">3 Days (Weekend Getaway)</option>
                  <option value="5">5 Days (Express Trip)</option>
                  <option value="7">7 Days (1 Week Explorer)</option>
                  <option value="10">10 Days (Deep Dive)</option>
                  <option value="14">14 Days (Grand Tour)</option>
                </select>
              </div>

              {/* Companions */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-wandor-prompt" />
                  <span>Who is traveling?</span>
                </label>
                <select
                  value={companions}
                  onChange={(e) => setCompanions(e.target.value)}
                  className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:outline-none focus:border-wandor-prompt cursor-pointer"
                >
                  <option value="Solo">Solo Traveler</option>
                  <option value="Couple">Couple / Romantic</option>
                  <option value="Friends">Group of Friends</option>
                  <option value="Family">Family with Kids</option>
                </select>
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-wandor-prompt" />
                  <span>Travel Budget Level</span>
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-900 focus:outline-none focus:border-wandor-prompt cursor-pointer"
                >
                  <option value="Budget">Backpacker / Budget Friendly</option>
                  <option value="Moderate">Moderate / Comfort ($150-$300/day)</option>
                  <option value="Luxury">Boutique / High-End Luxury</option>
                </select>
              </div>
            </div>

            {/* Interest Tags */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
                Select Your Travel Style & Vibe
              </label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((item) => {
                  const selected = selectedInterests.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleInterest(item)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border cursor-pointer flex items-center gap-1.5 ${
                        selected
                          ? 'bg-wandor-prompt text-white border-wandor-prompt shadow-sm'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5" />}
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prompt Area */}
            <div className="space-y-2 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-700 block">
                Additional Instructions or Desires
              </label>
              <textarea
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your ideal trip (e.g., I want early morning coffee, scenic walks, and no tourist traps)..."
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-900 focus:outline-none focus:border-wandor-prompt focus:bg-white resize-none"
              />
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                type="button"
                disabled={isGenerating}
                onClick={handleGenerate}
                className="w-full bg-wandor-dark text-white py-4 rounded-2xl font-semibold text-sm uppercase tracking-wider cursor-pointer hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 border-none"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-amber-300" />
                    <span>
                      {generationStep === 1 && 'Scanning Local Guides & Maps...'}
                      {generationStep === 2 && 'Optimizing Daily Routes...'}
                      {generationStep === 3 && 'Finalizing Itinerary...'}
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-amber-300" />
                    <span>Generate AI Itinerary</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Generated Itinerary Result */
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-200 shadow-xl space-y-6 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
              <div>
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase px-3 py-1 rounded-full">
                  AI Generated Custom Guide
                </span>
                <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mt-2">
                  {generatedItinerary.title}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSaveGeneratedItinerary(generatedItinerary)}
                  className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-semibold uppercase tracking-wider border-none cursor-pointer flex items-center gap-1.5 transition-colors"
                >
                  <Bookmark className="w-4 h-4" />
                  <span>Save to Wishlist</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGeneratedItinerary(null)}
                  className="px-4 py-2.5 bg-wandor-dark text-white rounded-xl text-xs font-semibold uppercase tracking-wider border-none cursor-pointer hover:bg-gray-800 transition-colors"
                >
                  Generate Another
                </button>
              </div>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed">{generatedItinerary.description}</p>

            {/* Generated Days */}
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-gray-900">Day 1 Schedule Preview</h3>
              <div className="space-y-3">
                {generatedItinerary.itineraryDays[0]?.activities.map((act) => (
                  <div key={act.id} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-start gap-4">
                    <span className="bg-wandor-prompt/10 text-wandor-prompt px-3 py-1 rounded-lg text-xs font-bold">
                      {act.time}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">{act.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{act.description}</p>
                      <span className="text-[11px] text-gray-400 mt-2 block">📍 {act.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Compass className="w-6 h-6 text-wandor-prompt flex-shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-gray-900">Like this custom plan?</div>
                  <div className="text-xs text-gray-600">Explore pre-verified creator itineraries or save this to your account.</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('discover')}
                className="px-5 py-2.5 bg-wandor-prompt text-white rounded-xl font-semibold text-xs uppercase tracking-wider border-none cursor-pointer whitespace-nowrap"
              >
                Explore Marketplace
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
