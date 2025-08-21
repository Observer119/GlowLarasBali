import React from 'react';
import Hero from '../src/components/Hero';
import WhyGlowLaras from '../src/components/WhyGlowLaras';
import FeaturedExperiences from '../src/components/FeaturedExperiences';
import Testimonials from '../src/components/Testimonials';
import Footer from '../src/components/Footer';
import CookieConsent from '../src/components/CookieConsent';

const HomePage: React.FC = () => {
  const handleSearch = (query: string) => {
    // Navigate to packages page with search query
    window.location.href = `/packages?search=${encodeURIComponent(query)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Hero onSearch={handleSearch} />
      
      {/* Why Choose GlowLaras */}
      <WhyGlowLaras />
      
      {/* Featured Experiences */}
      <FeaturedExperiences onSearch={handleSearch} />
      
      {/* Social Proof */}
      <Testimonials />
      
      {/* Footer */}
      <Footer />

      {/* Cookie Consent */}
      <CookieConsent />
    </div>
  );
};

export default HomePage;