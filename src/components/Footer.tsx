import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube, Flower2, Heart, MessageCircle } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-glow to-teal rounded-lg flex items-center justify-center">
                <Flower2 className="h-6 w-6 text-white" />
              </div>
              <div className="ml-3">
                <h3 className="text-xl font-bold">GlowLaras</h3>
                <p className="text-gray-400 text-sm">Curated Experiences</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Curated travel for self-love & soulful journeys. Bali experiences designed for women, digital nomads, and mindful explorers.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Our Packages</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Booking Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Cancellation</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-400 mt-0.5" />
                <div>
                  <p className="text-gray-300">Jl Pulau Supiori no 9</p>
                  <p className="text-gray-300">Pemecutan Klod, Denpasar</p>
                  <p className="text-gray-300">Bali, Indonesia</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MessageCircle className="h-5 w-5 text-glow mt-0.5" />
                <div>
                  <p className="text-gray-300">WhatsApp</p>
                  <a href="https://wa.me/6281353777698" className="text-glow hover:text-teal transition-colors">
                    +62 813 5377 7698
                  </a>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-glow" />
                <a href="mailto:admin@glowlaras.com" className="text-glow hover:text-teal transition-colors">
                  admin@glowlaras.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Liability Disclaimer */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="bg-umber/20 border border-umber/30 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Heart className="h-5 w-5 text-ocean mt-0.5 flex-shrink-0" />
              <div>
                <h5 className="text-gold font-medium mb-2">Important Safety Notice</h5>
                <p className="text-gray-300 text-sm leading-relaxed">
                  GlowLaras is not liable for individual safety during dangerous activities or accidents that may occur. 
                  All participants engage in activities at their own risk. We recommend travel insurance and following 
                  all safety guidelines provided by activity operators. Your wellbeing is our priority, but your safety 
                  is ultimately your responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 GlowLaras. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms
              </a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;