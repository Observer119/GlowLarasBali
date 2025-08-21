import React from 'react';
import { Heart, Sparkles, Users, Shield, Flower2, Star } from 'lucide-react';

const WhyGlowLaras: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Self-Love Centered',
      description: 'Every experience is designed to nurture your relationship with yourself through mindful exploration.',
      color: 'from-rose-500 to-pink-500'
    },
    {
      icon: Sparkles,
      title: 'Soulful Curation',
      description: 'Hand-picked experiences that connect you with Bali\'s spiritual essence and transformative energy.',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Users,
      title: 'Safe Community',
      description: 'Join like-minded women and mindful travelers in a supportive, judgment-free environment.',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Shield,
      title: 'Trusted Partners',
      description: 'We work exclusively with verified local guides and wellness practitioners who share our values.',
      color: 'from-blue-500 to-indigo-500'
    }
  ];

  return (
    <section id="why-glowlaras" className="py-20 bg-gradient-to-b from-sand/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Flower2 className="h-8 w-8 text-teal" />
            <h2 className="text-4xl font-bold text-gray-900">Why Choose GlowLaras?</h2>
            <Sparkles className="h-6 w-6 text-ocean" />
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We believe travel should be transformative, not just transactional. Every journey is crafted 
            to honor your inner wisdom while exploring Bali's sacred beauty.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
              >
                {/* Gradient top border */}
                <div className="bg-gradient-to-r from-glow to-teal h-2 w-full absolute top-0 left-0 rounded-t-2xl" />
                
                {/* Floating background glow */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-glow to-ocean opacity-10 rounded-full blur-xl group-hover:opacity-20 transition-opacity duration-500" />
                
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-glow to-teal rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-umber transition-colors">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-teal/10">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">Trusted by Soul Travelers</h3>
            <p className="text-gray-600">Real results from our growing community</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="group">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <Star className="h-6 w-6 text-gold fill-current" />
                <span className="text-3xl font-bold text-gray-900 group-hover:text-glow transition-colors">4.9</span>
              </div>
              <p className="text-gray-600">Transformation Rating</p>
              <p className="text-sm text-gray-500 mt-1">From 500+ soul travelers</p>
            </div>
            
            <div className="group">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <Users className="h-6 w-6 text-teal" />
                <span className="text-3xl font-bold text-gray-900 group-hover:text-teal transition-colors">500+</span>
              </div>
              <p className="text-gray-600">Happy Travelers</p>
              <p className="text-sm text-gray-500 mt-1">Mostly women & digital nomads</p>
            </div>
            
            <div className="group">
              <div className="flex items-center justify-center space-x-2 mb-3">
                <Flower2 className="h-6 w-6 text-teal" />
                <span className="text-3xl font-bold text-gray-900 group-hover:text-teal transition-colors">50+</span>
              </div>
              <p className="text-gray-600">Sacred Locations</p>
              <p className="text-sm text-gray-500 mt-1">Carefully curated experiences</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyGlowLaras;