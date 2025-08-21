import React from 'react';
import { Sparkles, Flower2, ArrowRight, Clock, MapPin, Star } from 'lucide-react';

interface ExperiencePreviewProps {
  onExploreAll: () => void;
}

const ExperiencePreview: React.FC<ExperiencePreviewProps> = ({ onExploreAll }) => {
  const previewExperiences = [
    {
      id: '1',
      title: '3-Day Soul Retreats',
      description: 'Deep transformation through sacred ceremonies and healing rituals',
      image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=600',
      duration: '3 Days',
      location: 'Ubud & Seminyak',
      price: 'From $650',
      highlights: ['Sacred Ceremonies', 'Healing Massages', 'Spiritual Guidance']
    },
    {
      id: '2',
      title: 'Full-Day Adventures',
      description: 'Curated day experiences blending culture, nature, and wellness',
      image: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=600',
      duration: '8 Hours',
      location: 'Various Locations',
      price: 'From $280',
      highlights: ['Cultural Immersion', 'Nature Exploration', 'Creative Workshops']
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-sand/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Flower2 className="h-8 w-8 text-teal" />
            <h2 className="text-4xl font-bold text-gray-900">Experience Types</h2>
            <Sparkles className="h-6 w-6 text-ocean" />
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose your perfect journey - from transformative multi-day retreats to 
            inspiring single-day adventures
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {previewExperiences.map((experience) => (
            <div
              key={experience.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              {/* Gradient top border */}
              <div className="bg-gradient-to-r from-glow via-ocean to-teal h-2 w-full"></div>
              
              {/* Image Section */}
              <div className="relative overflow-hidden">
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-umber/40 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2 shadow-md">
                  <span className="text-sm font-bold text-teal">{experience.price}</span>
                </div>
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Flower2 className="h-6 w-6 text-white/80" />
                </div>
              </div>

              {/* Content Section */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{experience.location}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-3">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-teal transition-colors">
                    {experience.title}
                  </h3>
                  <Sparkles className="h-5 w-5 text-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {experience.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {experience.highlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center space-x-1 px-3 py-1 bg-teal/10 text-teal text-sm rounded-full"
                      >
                        <Flower2 className="h-3 w-3" />
                        <span>{highlight}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={onExploreAll}
                  className="group/btn w-full bg-gradient-to-r from-glow to-teal text-white px-6 py-3 rounded-xl hover:from-glow/90 hover:to-teal/90 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <span>Explore {experience.title}</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-sand to-teal/10 rounded-2xl p-8 border border-teal/30">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Flower2 className="h-6 w-6 text-teal" />
              <h3 className="text-2xl font-semibold text-gray-900">Ready to Begin Your Journey?</h3>
              <Sparkles className="h-5 w-5 text-ocean" />
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join hundreds of women who have discovered their inner glow through our carefully curated Bali experiences.
            </p>
            <button
              onClick={onExploreAll}
              className="group bg-gradient-to-r from-glow to-teal text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1"
            >
              <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                <span>View All Experiences</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperiencePreview;