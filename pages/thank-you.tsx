import React from 'react';
import { Check, Calendar, Mail, Phone, Sparkles, Flower2 } from 'lucide-react';
import Navigation from '../src/components/Navigation';
import Footer from '../src/components/Footer';

const ThankYouPage: React.FC = () => {
  const bookingId = new URLSearchParams(window.location.search).get('booking_id') || 'BA123456';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        onSearch={() => {}}
        onCategoryFilter={() => {}}
        activeCategory="All"
      />
      
      {/* Success Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            {/* Success Icon */}
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Flower2 className="h-8 w-8 text-teal" />
              <h1 className="text-3xl font-bold text-gray-900">Booking Confirmed!</h1>
              <Sparkles className="h-6 w-6 text-ocean" />
            </div>
            
            <p className="text-xl text-gray-600 mb-8">
              Thank you for choosing GlowLaras. Your transformative journey awaits!
            </p>
            
            <div className="bg-gradient-to-r from-sand to-teal/10 rounded-xl p-6 mb-8 border border-teal/30">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Booking Details</h2>
              <p className="text-gray-600">Booking ID: <span className="font-mono font-medium">{bookingId}</span></p>
            </div>
            
            {/* What's Next */}
            <div className="text-left mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">What happens next?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-sand rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail className="h-4 w-4 text-glow" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Confirmation Email</h4>
                    <p className="text-gray-600 text-sm">You'll receive a detailed confirmation email with your booking details and important information.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-sand rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone className="h-4 w-4 text-glow" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Pre-Trip Contact</h4>
                    <p className="text-gray-600 text-sm">Our team will contact you 24–48 hours before your adventure with final details and pickup information.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-sand rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles className="h-4 w-4 text-glow" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Prepare to Shine</h4>
                    <p className="text-gray-600 text-sm">Get ready for an unforgettable experience in beautiful Bali!</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h4 className="font-medium text-gray-900 mb-3">Need Help?</h4>
              <p className="text-sm text-gray-600 mb-3">
                If you have any questions or need to make changes to your booking, please contact us:
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-center justify-center space-x-2">
                  <Mail className="h-4 w-4 text-glow" />
                  <span>admin@glowlaras.com</span>
                </p>
                <p className="flex items-center justify-center space-x-2">
                  <Phone className="h-4 w-4 text-glow" />
                  <span>+62 813 5377 7698</span>
                </p>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/packages"
                className="inline-flex items-center justify-center space-x-2 border border-teal text-teal px-6 py-3 rounded-lg hover:bg-teal/10 transition-all duration-200"
              >
                <Flower2 className="h-4 w-4" />
                <span>Browse More Experiences</span>
              </a>
              <a
                href="/"
                className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-glow to-teal text-white px-6 py-3 rounded-lg hover:from-glow/90 hover:to-teal/90 transition-all duration-200"
              >
                <Sparkles className="h-4 w-4" />
                <span>Return Home</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ThankYouPage;