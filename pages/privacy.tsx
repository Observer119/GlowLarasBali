import React from 'react';
import { Shield, Eye, Cookie, Lock, Flower2 } from 'lucide-react';
import Navigation from '../src/components/Navigation';
import Footer from '../src/components/Footer';

const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        onSearch={() => {}}
        onCategoryFilter={() => {}}
        activeCategory="All"
      />
      
      {/* Header */}
      <section className="bg-gradient-to-b from-sand via-coral/10 to-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Shield className="h-8 w-8 text-teal" />
              <h1 className="text-4xl font-bold text-gray-900">Privacy Policy</h1>
              <Flower2 className="h-6 w-6 text-ocean" />
            </div>
            <p className="text-xl text-gray-600">
              Your privacy matters to us. Learn how we protect and use your information.
            </p>
            <p className="text-sm text-gray-500 mt-2">Last updated: January 2025</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
            
            {/* Introduction */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                GlowLaras ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, disclose, and safeguard your information when you visit our website 
                or use our services for Bali travel experiences.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Eye className="h-5 w-5 text-glow mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900">Personal Information</h3>
                    <p className="text-gray-700 text-sm">
                      Name, email address, phone number, payment information, and travel preferences 
                      when you book our experiences.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Cookie className="h-5 w-5 text-glow mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900">Usage Information</h3>
                    <p className="text-gray-700 text-sm">
                      How you interact with our website, including pages visited, time spent, 
                      and preferences through cookies and similar technologies.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Lock className="h-5 w-5 text-glow mt-1" />
                  <div>
                    <h3 className="font-medium text-gray-900">Device Information</h3>
                    <p className="text-gray-700 text-sm">
                      IP address, browser type, device type, and operating system for security 
                      and optimization purposes.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* How We Use Information */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Process and fulfill your booking requests</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Communicate with you about your bookings and experiences</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Provide customer support and respond to inquiries</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Send promotional materials (with your consent)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Improve our website and services</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Comply with legal obligations</span>
                </li>
              </ul>
            </div>

            {/* Information Sharing */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Information Sharing</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We do not sell, trade, or rent your personal information. We may share your information with:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Local tour operators and service providers necessary for your experience</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Payment processors (Stripe) for secure transactions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Legal authorities when required by law</span>
                </li>
              </ul>
            </div>

            {/* Data Security */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-700 leading-relaxed">
                We implement appropriate security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. This includes SSL encryption, 
                secure payment processing, and regular security audits.
              </p>
            </div>

            {/* Your Rights */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Under GDPR and other privacy laws, you have the right to:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Access your personal data</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Correct inaccurate data</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Delete your data (right to be forgotten)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Object to processing</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Data portability</span>
                </li>
              </ul>
            </div>

            {/* Cookies */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cookies</h2>
              <p className="text-gray-700 leading-relaxed">
                We use cookies to enhance your browsing experience, remember your preferences, and analyze 
                website traffic. You can control cookie settings through your browser preferences. 
                Essential cookies are necessary for website functionality and cannot be disabled.
              </p>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-r from-sand to-teal/10 rounded-lg p-6 border border-teal/30">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you have questions about this Privacy Policy or wish to exercise your rights, 
                please contact us:
              </p>
              <div className="space-y-2 text-gray-700">
                <p>📧 admin@glowlaras.com</p>
                <p>📞 +62 813 5377 7698</p>
                <p>📍 Jl Pulau Supiori no 9, Pemecutan Klod, Denpasar, Bali, Indonesia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPage;