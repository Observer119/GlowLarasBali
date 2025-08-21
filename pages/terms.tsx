import React from 'react';
import { FileText, AlertTriangle, Shield, Flower2 } from 'lucide-react';
import Navigation from '../src/components/Navigation';
import Footer from '../src/components/Footer';

const TermsPage: React.FC = () => {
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
              <FileText className="h-8 w-8 text-teal" />
              <h1 className="text-4xl font-bold text-gray-900">Terms & Conditions</h1>
              <Flower2 className="h-6 w-6 text-ocean" />
            </div>
            <p className="text-xl text-gray-600">
              Please read these terms carefully before booking your GlowLaras experience.
            </p>
            <p className="text-sm text-gray-500 mt-2">Last updated: January 2025</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
            
            {/* Safety Disclaimer - Prominent */}
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
                <div>
                  <h2 className="text-xl font-semibold text-red-800 mb-3">Important Safety Disclaimer</h2>
                  <p className="text-red-700 leading-relaxed mb-3">
                    <strong>PARTICIPATION AT YOUR OWN RISK:</strong> GlowLaras is not liable for individual 
                    safety during activities or any accidents that may occur. All participants engage in 
                    activities at their own risk and responsibility.
                  </p>
                  <ul className="text-red-700 space-y-1 text-sm">
                    <li>• Adventure activities may involve inherent risks</li>
                    <li>• Participants must follow all safety guidelines provided</li>
                    <li>• Travel insurance is strongly recommended</li>
                    <li>• Medical conditions must be disclosed before participation</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Agreement */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Agreement to Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                By accessing and using GlowLaras services, you accept and agree to be bound by these 
                Terms and Conditions. If you do not agree to these terms, please do not use our services.
              </p>
            </div>

            {/* Booking Terms */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Booking Terms</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Confirmation</h3>
                  <p className="text-gray-700 text-sm">
                    Bookings are confirmed upon payment receipt. You will receive a confirmation email 
                    with detailed itinerary and pickup information.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Payment</h3>
                  <p className="text-gray-700 text-sm">
                    Full payment is required at time of booking. We accept major credit cards through 
                    our secure Stripe payment system.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Age Requirements</h3>
                  <p className="text-gray-700 text-sm">
                    Participants must be 18+ or accompanied by a guardian. Some activities may have 
                    specific age restrictions for safety reasons.
                  </p>
                </div>
              </div>
            </div>

            {/* Cancellation Policy */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cancellation Policy</h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span><strong>48+ hours:</strong> Full refund minus 5% processing fee</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span><strong>24-48 hours:</strong> 50% refund</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span><strong>Less than 24 hours:</strong> No refund</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span><strong>Weather cancellations:</strong> Full refund or rescheduling</span>
                </li>
              </ul>
            </div>

            {/* Liability Limitations */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Liability Limitations</h2>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
                <p className="text-amber-800 text-sm font-medium mb-2">
                  IMPORTANT: Please read this section carefully
                </p>
                <p className="text-amber-700 text-sm">
                  GlowLaras acts as an intermediary between travelers and local service providers. 
                  We are not responsible for the actions, errors, omissions, or negligence of third-party providers.
                </p>
              </div>
              
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Personal injury or property damage during activities</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Loss or theft of personal belongings</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Flight delays or transportation issues</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Force majeure events (natural disasters, political unrest)</span>
                </li>
              </ul>
            </div>

            {/* Participant Responsibilities */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Participant Responsibilities</h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Arrive on time for scheduled activities</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Follow all safety instructions and guidelines</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Disclose any medical conditions or physical limitations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Respect local customs and environment</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-teal mt-1">•</span>
                  <span>Maintain appropriate travel insurance</span>
                </li>
              </ul>
            </div>

            {/* Intellectual Property */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Intellectual Property</h2>
              <p className="text-gray-700 leading-relaxed">
                All content on our website, including text, graphics, logos, and images, is the property 
                of GlowLaras and protected by copyright laws. You may not reproduce, distribute, or 
                create derivative works without written permission.
              </p>
            </div>

            {/* Governing Law */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Governing Law</h2>
              <p className="text-gray-700 leading-relaxed">
                These terms are governed by the laws of Indonesia. Any disputes will be resolved 
                through arbitration in Bali, Indonesia.
              </p>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-r from-sand to-teal/10 rounded-lg p-6 border border-teal/30">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Questions?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                If you have questions about these Terms & Conditions, please contact us:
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

export default TermsPage;