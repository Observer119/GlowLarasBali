import React from 'react';
import { X, ArrowLeft, Sparkles, Flower2 } from 'lucide-react';
import Navigation from '../src/components/Navigation';
import Footer from '../src/components/Footer';

const BookingCancelledPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        onSearch={() => {}}
        onCategoryFilter={() => {}}
        activeCategory="All"
      />
      
      {/* Cancelled Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            {/* Cancelled Icon */}
            <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <X className="h-10 w-10 text-red-600" />
            </div>
            
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Flower2 className="h-8 w-8 text-gray-400" />
              <h1 className="text-3xl font-bold text-gray-900">Booking Cancelled</h1>
            </div>
            
            <p className="text-xl text-gray-600 mb-8">
              Your payment was cancelled. No charges have been made to your account.
            </p>
            
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
              <h2 className="text-lg font-semibold text-amber-800 mb-2">What happened?</h2>
              <p className="text-amber-700 text-sm">
                Your payment session was cancelled before completion. This could happen if you:
              </p>
              <ul className="text-amber-700 text-sm mt-2 space-y-1 text-left max-w-md mx-auto">
                <li>• Closed the payment window</li>
                <li>• Clicked the back button during checkout</li>
                <li>• Experienced a connection issue</li>
                <li>• Decided not to complete the purchase</li>
              </ul>
            </div>
            
            {/* Reassurance */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="font-medium text-gray-900 mb-2">Don't worry!</h3>
              <p className="text-sm text-gray-600">
                Your selected experiences are still available. You can return to your cart 
                or browse our packages to start a new booking.
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/booking"
                className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-glow to-teal text-white px-6 py-3 rounded-lg hover:from-glow/90 hover:to-teal/90 transition-all duration-200"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return to Cart</span>
              </a>
              <a
                href="/packages"
                className="inline-flex items-center justify-center space-x-2 border border-teal text-teal px-6 py-3 rounded-lg hover:bg-teal/10 transition-all duration-200"
              >
                <Flower2 className="h-4 w-4" />
                <span>Browse Experiences</span>
              </a>
            </div>
            
            {/* Contact Support */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-2">Need help with your booking?</p>
              <div className="flex items-center justify-center space-x-4 text-sm">
                <a href="mailto:admin@glowlaras.com" className="text-glow hover:text-teal">
                  admin@glowlaras.com
                </a>
                <span className="text-gray-300">|</span>
                <a href="https://wa.me/6281353777698" className="text-glow hover:text-teal">
                  WhatsApp Support
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookingCancelledPage;