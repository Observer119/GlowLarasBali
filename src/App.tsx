import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { BookingProvider } from './contexts/BookingContext';
import { CartProvider } from '../context/CartContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WhyGlowLaras from './components/WhyGlowLaras';
import HowItWorks from './components/HowItWorks';
import ExperiencePreview from './components/ExperiencePreview';
import ExperiencesPage from './components/ExperiencesPage';
import PackageDetails from './components/PackageDetails';
import StripeCheckout from './components/StripeCheckout';
import BookingConfirmation from './components/BookingConfirmation';
import Testimonials from './components/Testimonials';
import AccountManagement from './components/AccountManagement';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import { Package } from './types';

type AppView = 'home' | 'experiences' | 'account';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');

  const handlePackageClick = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsDetailsOpen(true);
  };

  const handleBookNow = () => {
    setIsDetailsOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCheckoutSuccess = () => {
    setIsCheckoutOpen(false);
    setIsConfirmationOpen(true);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentView('experiences');
  };

  const handleCategoryFilter = (category: string) => {
    setCategoryFilter(category);
  };

  const handleExploreExperiences = () => {
    setCurrentView('experiences');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSearchQuery('');
    setCategoryFilter('All');
  };

  const handleShowAccount = () => {
    setCurrentView('account');
  };

  return (
    <AuthProvider>
      <BookingProvider>
        <CartProvider>
          <div className="min-h-screen bg-gray-50">
            <Navigation
              onSearch={handleSearch}
              onCategoryFilter={handleCategoryFilter}
              activeCategory={categoryFilter}
              currentView={currentView}
              onShowAccount={handleShowAccount}
              onShowAuth={(mode) => {
                setAuthMode(mode);
                setIsAuthModalOpen(true);
              }}
            />
            
            {/* Home View */}
            {currentView === 'home' && (
              <>
                <Hero 
                  onSearch={handleSearch}
                  onExploreExperiences={handleExploreExperiences}
                />
                
                <WhyGlowLaras />
                
                <HowItWorks />
                
                <ExperiencePreview onExploreAll={handleExploreExperiences} />
                
                <Testimonials />
              </>
            )}

            {/* Experiences View */}
            {currentView === 'experiences' && (
              <ExperiencesPage
                searchQuery={searchQuery}
                onPackageSelect={handlePackageClick}
                onBack={handleBackToHome}
              />
            )}

            {/* Account View */}
            {currentView === 'account' && (
              <AccountManagement />
            )}
            
            <Footer />

            {/* Modal Components */}
            {selectedPackage && (
              <PackageDetails
                package={selectedPackage}
                isOpen={isDetailsOpen}
                onClose={() => setIsDetailsOpen(false)}
                onBookNow={handleBookNow}
              />
            )}

            <StripeCheckout
              isOpen={isCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
              onSuccess={handleCheckoutSuccess}
            />

            <BookingConfirmation
              isOpen={isConfirmationOpen}
              onClose={() => setIsConfirmationOpen(false)}
            />

            <AuthModal
              isOpen={isAuthModalOpen}
              onClose={() => setIsAuthModalOpen(false)}
              initialMode={authMode}
            />

            <CookieConsent />
          </div>
        </CartProvider>
      </BookingProvider>
    </AuthProvider>
  );
}

export default App;