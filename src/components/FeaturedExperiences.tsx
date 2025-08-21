import React from 'react';
import { Sparkles, Flower2, Clock, MapPin, ArrowRight } from 'lucide-react';
import { threeDayPackages, fullDayPackages } from '../lib/supabase';
import { Package } from '../types';

interface FeaturedExperiencesProps {
  onSearch: (query: string) => void;
  onPackageSelect?: (pkg: Package) => void;
}

const FeaturedExperiences: React.FC<FeaturedExperiencesProps> = ({ onSearch, onPackageSelect }) => {
  return (
    <section id="featured-experiences" className="relative bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="bg-gradient-to-r from-glow via-teal to-coral h-1 w-32 mx-auto mb-6 rounded-full shadow-sm"></div>
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Flower2 className="h-8 w-8 text-teal" />
            <h2 className="text-4xl font-bold text-gray-900">Featured Experiences</h2>
            <Sparkles className="h-6 w-6 text-ocean" />
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover handpicked adventures and transformative journeys designed for mindful exploration
          </p>
        </div>

        {/* Glow Journeys */}
        <div className="space-y-16">
          {/* 3-Day Packages */}
          <div id="three-day-journeys">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">3-Day Transformative Journeys</h3>
              <p className="text-gray-600">Deep immersion experiences for profound transformation</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {threeDayPackages.map((p) => (
                <div key={p.id} className="group relative rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2">
                  {/* Gradient top border */}
                  <div className="bg-gradient-to-r from-glow via-ocean to-teal h-2 w-full"></div>

                  {/* Image section */}
                  <div className="relative overflow-hidden">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-white/95 to-sand/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-md border border-teal/30">
                      <div className="flex items-center space-x-1">
                        <Sparkles className="h-4 w-4 text-glow" />
                        <span className="text-lg font-bold text-umber">${p.price}</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-umber/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Flower2 className="h-6 w-6 text-white/80" />
                    </div>
                  </div>

                  {/* Package content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{p.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{p.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 mb-3">
                      <Flower2 className="h-4 w-4 text-gold fill-current" />
                      <span className="text-sm font-medium text-gray-700">{p.rating}</span>
                      <span className="text-sm text-gray-500">({p.reviews_count} reviews)</span>
                    </div>

                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-xl text-gray-900 group-hover:text-umber transition-colors duration-300">{p.name}</h3>
                      <Sparkles className="h-5 w-5 text-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <p className="text-sm text-gray-600 mb-4 group-hover:text-gray-700 transition-colors flex items-center">
                      <Flower2 className="h-3 w-3 mr-2 text-teal/70" />
                      {p.description}
                    </p>

                    <button
                      onClick={() => onPackageSelect?.(p)}
                      className="group/btn w-full bg-gradient-to-r from-glow to-teal text-white px-4 py-3 rounded-lg hover:from-glow/90 hover:to-teal/90 transition-all duration-200 flex items-center justify-center space-x-2"
                    >
                      <Sparkles className="h-4 w-4 group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span>Book Journey</span>
                      <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Day Packages */}
          <div id="full-day-adventures">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Full-Day Adventures</h3>
              <p className="text-gray-600">Single-day experiences for focused exploration and discovery</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {fullDayPackages.map((p) => (
                <div key={p.id} className="group relative rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2">
                  {/* Gradient top border */}
                  <div className="bg-gradient-to-r from-glow via-ocean to-teal h-2 w-full"></div>

                  {/* Image section */}
                  <div className="relative overflow-hidden">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-white/95 to-sand/95 backdrop-blur-sm rounded-full px-3 py-1 shadow-md border border-teal/30">
                      <div className="flex items-center space-x-1">
                        <Sparkles className="h-3 w-3 text-glow" />
                        <span className="text-sm font-bold text-umber">${p.price}</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-umber/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Flower2 className="h-5 w-5 text-white/80" />
                    </div>
                  </div>

                  {/* Package content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{p.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{p.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 mb-3">
                      <Flower2 className="h-4 w-4 text-gold fill-current" />
                      <span className="text-sm font-medium text-gray-700">{p.rating}</span>
                      <span className="text-sm text-gray-500">({p.reviews_count} reviews)</span>
                    </div>

                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-lg text-gray-900 group-hover:text-umber transition-colors duration-300">{p.name}</h3>
                      <Sparkles className="h-4 w-4 text-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    <p className="text-sm text-gray-600 mb-4 group-hover:text-gray-700 transition-colors flex items-center">
                      <Flower2 className="h-3 w-3 mr-2 text-teal/70" />
                      {p.description}
                    </p>

                    <button
                      onClick={() => onPackageSelect?.(p)}
                      className="group/btn w-full bg-gradient-to-r from-glow to-teal text-white px-4 py-2 rounded-lg hover:from-glow/90 hover:to-teal/90 transition-all duration-200 flex items-center justify-center space-x-2"
                    >
                      <Sparkles className="h-3 w-3 group-hover/btn:rotate-12 transition-transform duration-300" />
                      <span>Book Journey</span>
                      <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedExperiences;
