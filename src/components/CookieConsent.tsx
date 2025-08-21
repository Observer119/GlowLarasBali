import React, { useState, useEffect } from 'react';
import { X, Cookie, Shield, Eye } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('glowlaras-cookie-consent');
    if (!consent) {
      // Show banner after a short delay for better UX
      setTimeout(() => setIsVisible(true), 1000);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem('glowlaras-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const acceptEssential = () => {
    localStorage.setItem('glowlaras-cookie-consent', 'essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/95 backdrop-blur-md border border-amber-200/50 rounded-xl shadow-2xl p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-glow to-teal rounded-lg flex items-center justify-center">
                <Cookie className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Cookie Preferences</h3>
                <p className="text-sm text-gray-600">We care about your privacy & soulful experience</p>
              </div>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-4 w-4 text-gray-500" />
            </button>
          </div>

          <div className="mb-6">
            <p className="text-gray-700 mb-3">
              We use cookies to enhance your GlowLaras journey, remember your preferences, and provide personalized 
              recommendations for your soulful Bali adventures.
            </p>
            
            {showDetails && (
              <div className="bg-sand rounded-lg p-4 space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <Shield className="h-4 w-4 text-teal mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Essential Cookies:</strong>
                    <p className="text-gray-600">Required for basic site functionality, security, and your booking experience.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Eye className="h-4 w-4 text-glow mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Analytics Cookies:</strong>
                    <p className="text-gray-600">Help us understand how you interact with our platform to improve your experience.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-2">
                  <Cookie className="h-4 w-4 text-coral mt-0.5" />
                  <div>
                    <strong className="text-gray-900">Personalization Cookies:</strong>
                    <p className="text-gray-600">Remember your preferences and provide tailored recommendations.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="text-glow hover:text-teal text-sm font-medium transition-colors"
            >
              {showDetails ? 'Hide Details' : 'Show Details'}
            </button>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={acceptEssential}
                className="px-4 py-2 border border-mist text-stone rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Essential Only
              </button>
              <button
                onClick={acceptAll}
                className="px-6 py-2 bg-gradient-to-r from-glow to-teal text-white rounded-lg hover:from-glow/90 hover:to-teal/90 transition-all duration-200 text-sm font-medium shadow-md hover:shadow-lg"
              >
                Accept All Cookies
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              By continuing to use GlowLaras, you agree to our{' '}
              <a href="#" className="text-glow hover:text-teal underline">Privacy Policy</a> and{' '}
              <a href="#" className="text-glow hover:text-teal underline">Cookie Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


export default CookieConsent