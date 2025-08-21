import React from 'react';
import { Star, Quote, Heart, Sparkles, Flower2 } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: 'Sarah Chen',
      location: 'Digital Nomad, Singapore',
      rating: 5,
      text: 'GlowLaras gave me exactly what I needed - a safe space to reconnect with myself while exploring Bali\'s magic. The Ubud wellness escape was transformative.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      journey: 'Ubud Wellness Escape'
    },
    {
      name: 'Maria Rodriguez',
      location: 'Entrepreneur, Mexico City',
      rating: 5,
      text: 'As a solo female traveler, I felt completely safe and supported. The spiritual soul reset helped me find clarity I\'d been searching for years.',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      journey: 'Spiritual Soul Reset'
    },
    {
      name: 'Emma Thompson',
      location: 'Wellness Coach, London',
      rating: 5,
      text: 'The attention to detail and genuine care from the GlowLaras team made this more than just a trip - it was a journey home to myself.',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      journey: 'Seminyak 3-Day Glow'
    },
    {
      name: 'Priya Sharma',
      location: 'Software Developer, Mumbai',
      rating: 5,
      text: 'Perfect for busy professionals who need to disconnect and recharge. The healing rituals and spa treatments were exactly what my soul needed.',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
      journey: 'Healing & Spa Retreat'
    }
  ];

  const communityStats = [
    { number: '500+', label: 'Soul Travelers', icon: Heart },
    { number: '4.9', label: 'Average Rating', icon: Star },
    { number: '95%', label: 'Return Rate', icon: Sparkles },
    { number: '50+', label: 'Sacred Locations', icon: Flower2 }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-sand/30 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Heart className="h-8 w-8 text-ocean" />
            <h2 className="text-4xl font-bold text-gray-900">Soul Stories</h2>
            <Sparkles className="h-6 w-6 text-gold" />
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real transformations from women who chose to prioritize their inner glow and 
            discovered the magic of mindful travel in Bali.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Gradient top border */}
              <div className="bg-gradient-to-r from-ocean via-gold to-glow h-2 w-full absolute top-0 left-0 rounded-t-2xl" />
              
              {/* Background glow */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-glow to-ocean opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity duration-500" />
              
              <div className="relative">
                {/* Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <Quote className="h-8 w-8 text-gold opacity-50" />
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-gold fill-current" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 leading-relaxed mb-6 group-hover:text-gray-800 transition-colors">
                  "{testimonial.text}"
                </p>

                {/* Journey Badge */}
                <div className="mb-6">
                  <span className="inline-flex items-center space-x-1 px-3 py-1 bg-gradient-to-r from-teal/20 to-glow/20 text-umber text-xs rounded-full font-medium">
                    <Flower2 className="h-3 w-3" />
                    <span>{testimonial.journey}</span>
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-teal/30 group-hover:border-teal/50 transition-colors"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 group-hover:text-umber transition-colors">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Community Stats */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-16 border border-teal/10">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="h-6 w-6 text-gold" />
              <h3 className="text-2xl font-semibold text-gray-900">Our Growing Community</h3>
              <Heart className="h-6 w-6 text-ocean" />
            </div>
            <p className="text-gray-600">Join a supportive community of mindful travelers and soul seekers</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {communityStats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="flex items-center justify-center mb-3">
                    <IconComponent className="h-6 w-6 text-glow mr-2 group-hover:scale-110 transition-transform" />
                    <span className="text-3xl font-bold text-gray-900 group-hover:text-glow transition-colors">
                      {stat.number}
                    </span>
                  </div>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Local Partnerships */}
        <div className="bg-gradient-to-r from-sand to-teal/10 rounded-2xl p-8 border border-teal/30">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Flower2 className="h-6 w-6 text-teal" />
              <h3 className="text-2xl font-semibold text-gray-900">Rooted in Community</h3>
            </div>
            <p className="text-gray-700 mb-6 max-w-3xl mx-auto leading-relaxed">
              We partner exclusively with local Balinese healers, wellness practitioners, and sustainable businesses 
              to ensure your journey supports the community while honoring ancient traditions.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              <span className="flex items-center space-x-1">
                <Heart className="h-4 w-4 text-ocean" />
                <span>Local Healers</span>
              </span>
              <span className="flex items-center space-x-1">
                <Flower2 className="h-4 w-4 text-teal" />
                <span>Sacred Temples</span>
              </span>
              <span className="flex items-center space-x-1">
                <Sparkles className="h-4 w-4 text-ocean" />
                <span>Sustainable Tourism</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;