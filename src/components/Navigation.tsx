import React, { useState } from 'react';
import { Search, User, Menu, X, MapPin, Phone, Mail, Flower2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface NavigationProps {
  onSearch: (query: string) => void;
  onCategoryFilter: (category: string) => void;
  activeCategory: string;
  currentView?: string;
  onShowAccount?: () => void;
  onShowAuth?: (mode: 'signin' | 'signup') => void;
}

const Navigation: React.FC<NavigationProps> = ({ 
  onSearch, 
  onCategoryFilter, 
  activeCategory, 
  currentView, 
  onShowAccount,
  onShowAuth 
}) => {
  const { user, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Cultural', 'Adventure', 'Beach', 'Nature', 'Culinary'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      setIsProfileOpen(false);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      {/* Top Contact Bar */}
      <div className="bg-gradient-to-r from-glow to-teal text-white py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center md:justify-between items-center text-xs">
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <MapPin size={12} />
                <span>Bali, Indonesia</span>
              </div>
              <div className="flex items-center space-x-1">
                <Phone size={12} />
                <span>+62 813 5377 7698</span>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Mail size={12} />
              <span>admin@glowlaras.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-glow to-teal rounded-full flex items-center justify-center shadow-lg">
                  <Flower2 className="h-7 w-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-ocean to-gold rounded-full animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-glow to-teal bg-clip-text text-transparent">
                  GlowLaras
                </h1>
                <p className="text-xs text-gray-500 font-medium">Soulful Bali Journeys</p>
              </div>
            </div>

            {/* Center Navigation Links - Desktop */}
            <div className="hidden lg:flex items-center space-x-8">
              <button 
                onClick={() => window.location.href = '/'}
                className="text-gray-700 hover:text-glow transition-colors font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => onSearch('')}
                className="text-gray-700 hover:text-glow transition-colors font-medium"
              >
                Experiences
              </button>
              <button 
                onClick={() => {
                  const aboutSection = document.getElementById('why-glowlaras');
                  aboutSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-gray-700 hover:text-glow transition-colors font-medium"
              >
                About
              </button>
              <button 
                onClick={() => {
                  const reviewsSection = document.getElementById('testimonials');
                  reviewsSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-gray-700 hover:text-glow transition-colors font-medium"
              >
                Reviews
              </button>
              <a 
                href="https://wa.me/6281353777698?text=Hi! I'm interested in GlowLaras experiences"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-glow transition-colors font-medium"
              >
                Contact
              </a>
            </div>

            {/* Right Section - Search & User */}
            <div className="flex items-center space-x-4">
              {/* Search Button - Desktop */}
              <div className="hidden md:block">
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-64 pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-full bg-gray-50 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-glow/30 focus:border-glow focus:bg-white transition-all"
                      placeholder="Search experiences..."
                    />
                  </div>
                </form>
              </div>

              {/* User Menu */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-glow to-teal rounded-full flex items-center justify-center shadow-md">
                      <User className="h-5 w-5 text-white" />
                    </div>
                    <span className="hidden md:block font-medium text-gray-700">{user.full_name || 'User'}</span>
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-20">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user.full_name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <div className="py-1">
                        <button 
                          onClick={() => {
                            onShowAccount?.();
                            setIsProfileOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          My Journeys
                        </button>
                        <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          Glow Credits
                        </button>
                        <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                          Settings
                        </button>
                        <hr className="my-1 border-gray-100" />
                        <button
                          onClick={handleSignOut}
                          className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <button className="text-gray-700 hover:text-glow transition-colors font-medium">
                    onClick={() => onShowAuth?.('signin')}
                    Sign In
                  </button>
                  <button 
                    onClick={() => onShowAuth?.('signup')}
                    className="bg-gradient-to-r from-glow to-teal text-white px-6 py-2.5 rounded-full hover:from-glow/90 hover:to-teal/90 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                  >
                    Join GlowLaras
                  </button>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="border-t border-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="hidden md:flex items-center justify-center space-x-8 py-4">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => onCategoryFilter(category)}
                  className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    activeCategory === category
                      ? 'text-glow'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {category}
                  {activeCategory === category && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-glow to-teal rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>


      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch}>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 text-sm border border-gray-200 rounded-full bg-gray-50 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-glow/30 focus:border-glow focus:bg-white"
                  placeholder="Search experiences..."
                />
              </div>
            </form>

            {/* Mobile Navigation Links */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  window.location.href = '/';
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-glow hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                Home
              </button>
              <button
                onClick={() => {
                  onSearch('');
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-glow hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                Experiences
              </button>
              <button
                onClick={() => {
                  const aboutSection = document.getElementById('why-glowlaras');
                  aboutSection?.scrollIntoView({ behavior: 'smooth' });
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-glow hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                About
              </button>
              <button
                onClick={() => {
                  const reviewsSection = document.getElementById('testimonials');
                  reviewsSection?.scrollIntoView({ behavior: 'smooth' });
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-glow hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                Reviews
              </button>
              <a 
                href="https://wa.me/6281353777698?text=Hi! I'm interested in GlowLaras experiences"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-gray-700 hover:text-glow hover:bg-gray-50 rounded-lg transition-colors font-medium"
              >
                Contact
              </a>
            </div>

            {/* Mobile Categories */}
            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-4">Categories</p>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      onCategoryFilter(category);
                      setIsMenuOpen(false);
                    }}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeCategory === category
                        ? 'bg-gradient-to-r from-glow/10 to-teal/10 text-glow border border-glow/20'
                        : 'text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;