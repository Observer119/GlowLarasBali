import React, { useState } from 'react';
import { Search, Star, MessageCircle, Sparkles, Heart, Flower2, ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  onSearch: (query: string) => void;
  onExploreExperiences: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch, onExploreExperiences }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const handleQuickSearch = (query: string) => {
    onSearch(query);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-sand/30 to-teal/10">
      {/* Ambient Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-glow/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-ocean/15 rounded-full blur-2xl animate-pulse delay-500"></div>
        
        {/* Floating decorative elements */}
        <div className="absolute top-20 left-20 text-glow/30 animate-bounce">
          <Sparkles className="w-6 h-6" />
        </div>
        <div className="absolute top-40 right-32 text-ocean/30 animate-bounce delay-300">
          <Heart className="w-5 h-5" />
        </div>
        <div className="absolute bottom-40 left-16 text-teal/30 animate-bounce delay-700">
          <Flower2 className="w-7 h-7" />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen">
          {/* Content Section */}
          <div className="space-y-8">
            {/* Brand Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-teal/20 shadow-lg">
              <Sparkles className="w-5 h-5 text-teal mr-3" />
              <span className="text-sm font-medium text-stone-700">Curated Bali Soul Journeys</span>
            </div>

            {/* Main Headlines */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-glow via-ocean to-teal bg-clip-text text-transparent">
                  Discover Your
                </span>
                <br />
                <span className="bg-gradient-to-r from-teal via-glow to-ocean bg-clip-text text-transparent">
                  Inner Glow
                </span>
              </h1>
              
              <p className="text-xl lg:text-2xl text-stone-600 font-light leading-relaxed max-w-2xl">
                Transformative Bali experiences designed for self-love, healing, and soulful exploration
              </p>
              
              <p className="text-lg text-umber/80 leading-relaxed max-w-xl">
                Join mindful women and digital nomads on curated journeys that blend adventure, 
                wellness, and spiritual awakening in paradise.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-8 py-6">
              <div className="flex items-center space-x-2">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <span className="text-stone-600 font-medium">4.9 Rating</span>
              </div>
              <div className="text-stone-600">
                <span className="font-semibold text-teal">500+</span> Soul Travelers
              </div>
              <div className="text-stone-600">
                <span className="font-semibold text-ocean">50+</span> Sacred Locations
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onExploreExperiences}
                className="group px-8 py-4 bg-gradient-to-r from-glow via-ocean to-teal text-white font-semibold rounded-full hover:shadow-2xl hover:shadow-glow/25 transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Explore Experiences</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
              
              <a 
                href="https://wa.me/6281353777698?text=Hi! I'm interested in GlowLaras experiences"
                target="_blank"
                rel="noopener noreferrer"
                className="group px-8 py-4 border-2 border-teal text-teal font-semibold rounded-full hover:bg-teal hover:text-white transform hover:scale-105 transition-all duration-300"
              >
                <div className="flex items-center justify-center space-x-2">
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat with Us</span>
                </div>
              </a>
            </div>

            {/* Search Bar */}
            <div className="max-w-lg">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search healing ceremonies, spiritual journeys..."
                  className="w-full pl-12 pr-4 py-4 bg-white/80 backdrop-blur-sm border border-teal/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal text-stone-700 placeholder-stone-400 shadow-lg"
                />
              </form>
            </div>

            {/* Quick Categories */}
            <div className="space-y-3">
              <p className="text-stone-600 font-medium">Popular Journeys:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Healing Rituals',
                  'Sacred Ceremonies', 
                  'Spiritual Journeys',
                  'Wellness Retreats',
                  'Adventure & Play'
                ].map((category) => (
                  <button
                    key={category}
                    onClick={() => handleQuickSearch(category.toLowerCase())}
                    className="px-4 py-2 text-stone-600 bg-white/60 border border-teal/30 rounded-full hover:bg-teal/10 hover:border-teal transition-all duration-200 backdrop-blur-sm"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Visual Section */}
          <div className="relative">
            {/* Main Hero Image */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-umber/40 via-transparent to-transparent rounded-3xl z-10"></div>
              <img 
                src="https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Sacred Bali Temple Experience"
                className="w-full h-[500px] object-cover rounded-3xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Floating Info Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-6 z-20 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-umber mb-1">Sacred Temple Ceremony</h3>
                    <p className="text-stone-600 text-sm">Connect with ancient wisdom</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-gold fill-current" />
                    <span className="text-sm font-medium">4.9</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Images Grid */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="relative group overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Beach Healing Session"
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-white text-sm font-medium">Beach Healing</span>
                  <div className="flex items-center space-x-1 mt-1">
                    <Heart className="w-3 h-3 text-white" />
                    <span className="text-white text-xs">Soul Restoration</span>
                  </div>
                </div>
              </div>
              
              <div className="relative group overflow-hidden rounded-2xl">
                <img 
                  src="https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Yoga & Wellness"
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ocean/60 to-transparent"></div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-white text-sm font-medium">Yoga & Wellness</span>
                  <div className="flex items-center space-x-1 mt-1">
                    <Sparkles className="w-3 h-3 text-white" />
                    <span className="text-white text-xs">Inner Balance</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-teal/20">
              <div className="flex items-center space-x-2 mb-2">
                <Star className="w-5 h-5 text-gold fill-current" />
                <span className="font-bold text-teal">4.9</span>
              </div>
              <p className="text-xs text-stone-600">500+ Reviews</p>
            </div>

            <div className="absolute top-1/2 -left-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl border border-ocean/20">
              <div className="flex items-center space-x-2 mb-2">
                <Heart className="w-5 h-5 text-ocean" />
                <span className="font-bold text-ocean">95%</span>
              </div>
              <p className="text-xs text-stone-600">Return Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;