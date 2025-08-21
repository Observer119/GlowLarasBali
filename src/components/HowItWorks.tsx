import React from 'react';
import { Search, Calendar, CreditCard, Sparkles, ArrowRight, Flower2 } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: Search,
      title: 'Pick Your Glow Journey',
      description: 'Browse our curated collection of transformative Bali experiences designed for self-discovery.',
      color: 'from-amber-500 to-orange-500',
      delay: '0s'
    },
    {
      icon: Calendar,
      title: 'Select & Customize',
      description: 'Choose your dates, participants, and add healing rituals or wellness add-ons to personalize your journey.',
      color: 'from-emerald-500 to-teal-500',
      delay: '0.2s'
    },
    {
      icon: CreditCard,
      title: 'Secure Payment',
      description: 'Complete your booking with our secure Stripe checkout. Instant confirmation and detailed itinerary.',
      color: 'from-blue-500 to-indigo-500',
      delay: '0.4s'
    },
    {
      icon: Sparkles,
      title: 'Prepare to Shine',
      description: 'Receive your welcome package with local insights, packing tips, and pre-journey meditation guide.',
      color: 'from-rose-500 to-pink-500',
      delay: '0.6s'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-sand/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Sparkles className="h-8 w-8 text-ocean" />
            <h2 className="text-4xl font-bold text-gray-900">How It Works</h2>
            <Flower2 className="h-8 w-8 text-teal" />
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your journey to self-discovery starts with a simple click. We've made booking your 
            transformative Bali experience as peaceful as the destination itself.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-glow via-teal via-coral to-gold transform -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={index}
                  className="group relative"
                  style={{ animationDelay: step.delay }}
                >
                  {/* Step Card */}
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden">
                    {/* Gradient top border */}
                    <div className="bg-gradient-to-r from-glow to-teal h-2 w-full absolute top-0 left-0 rounded-t-2xl" />
                    
                    {/* Background glow */}
                    <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-glow to-teal opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-500" />
                    
                    {/* Step Number */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-gray-600">{index + 1}</span>
                    </div>
                    
                    <div className="relative">
                      {/* Icon */}
                      <div className="w-16 h-16 bg-gradient-to-br from-glow to-teal rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-umber transition-colors">
                        {step.title}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed mb-6 group-hover:text-gray-700 transition-colors">
                        {step.description}
                      </p>
                      
                      {/* Arrow (except last step) */}
                      {index < steps.length - 1 && (
                        <div className="hidden lg:block absolute -right-4 top-1/2 transform -translate-y-1/2">
                          <ArrowRight className="h-6 w-6 text-mist group-hover:text-ocean transition-colors" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-sand to-teal/10 rounded-2xl p-8 border border-teal/30">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Flower2 className="h-6 w-6 text-teal" />
              <h3 className="text-2xl font-semibold text-gray-900">Ready to Begin Your Journey?</h3>
              <Sparkles className="h-5 w-5 text-ocean" />
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join hundreds of women who have discovered their inner glow through our carefully curated Bali experiences.
            </p>
            <button className="group relative bg-gradient-to-r from-glow to-teal text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="flex items-center space-x-2">
                <Search className="h-5 w-5 group-hover:scale-110 transition-transform" />
                <span>Explore Glow Journeys</span>
                <Sparkles className="h-4 w-4 group-hover:rotate-12 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;