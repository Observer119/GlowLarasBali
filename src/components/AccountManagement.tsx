import React, { useState } from 'react';
import { User, Calendar, Heart, Settings, LogOut, Sparkles, Flower2, Star, MapPin } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const AccountManagement: React.FC = () => {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');

  // Mock data for user bookings and glow credits
  const mockBookings = [
    {
      id: '1',
      packageName: 'Ubud Wellness Escape',
      date: '2024-03-15',
      status: 'completed',
      rating: 5,
      glowCredits: 50
    },
    {
      id: '2',
      packageName: 'Seminyak 3-Day Glow',
      date: '2024-04-20',
      status: 'upcoming',
      glowCredits: 75
    }
  ];

  const totalGlowCredits = 125;

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'bookings', label: 'My Journeys', icon: Calendar },
    { id: 'glow-credits', label: 'Glow Credits', icon: Sparkles },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (!user) {
    return (
      <section className="py-20 bg-gradient-to-b from-amber-50/30 to-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to GlowLaras</h2>
            <p className="text-gray-600 mb-6">Sign in to access your account and manage your soulful journeys.</p>
            <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-200">
              Sign In
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50/30 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Flower2 className="h-8 w-8 text-amber-600" />
            <h1 className="text-4xl font-bold text-gray-900">My GlowLaras</h1>
            <Sparkles className="h-6 w-6 text-ocean" />
          </div>
          <p className="text-xl text-gray-600">Manage your soulful journey and track your transformation</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              {/* User Info */}
              <div className="text-center mb-6 pb-6 border-b border-gray-200">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">{user.full_name}</h3>
                <p className="text-sm text-gray-500">{user.email}</p>
                <div className="flex items-center justify-center space-x-1 mt-2">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span className="text-sm font-medium text-glow">{totalGlowCredits} Glow Credits</span>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 border border-amber-200'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
                
                <button
                  onClick={handleSignOut}
                  className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-all"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium">Sign Out</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {activeTab === 'profile' && (
                <div>
                  <div className="flex items-center space-x-2 mb-6">
                    <User className="h-6 w-6 text-amber-600" />
                    <h2 className="text-2xl font-semibold text-gray-900">Profile</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        value={user.full_name}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={user.email}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        placeholder="Add your phone number"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                      <input
                        type="text"
                        placeholder="Your city, country"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  
                  <div className="mt-6">
                    <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-200">
                      Update Profile
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'bookings' && (
                <div>
                  <div className="flex items-center space-x-2 mb-6">
                    <Calendar className="h-6 w-6 text-amber-600" />
                    <h2 className="text-2xl font-semibold text-gray-900">My Journeys</h2>
                  </div>
                  
                  <div className="space-y-6">
                    {mockBookings.map((booking) => (
                      <div key={booking.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{booking.packageName}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <div className="flex items-center space-x-1">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="h-4 w-4" />
                                <span>Bali, Indonesia</span>
                              </div>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'completed' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-amber-100 text-amber-800'
                          }`}>
                            {booking.status === 'completed' ? 'Completed' : 'Upcoming'}
                          </span>
                        </div>
                        
                        {booking.status === 'completed' && booking.rating && (
                          <div className="flex items-center space-x-2 mb-3">
                            <span className="text-sm text-gray-600">Your rating:</span>
                            <div className="flex items-center space-x-1">
                              {[...Array(booking.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 text-amber-400 fill-current" />
                              ))}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Sparkles className="h-4 w-4 text-amber-500" />
                            <span className="text-sm font-medium text-amber-600">
                              +{booking.glowCredits} Glow Credits earned
                            </span>
                          </div>
                          <button className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'glow-credits' && (
                <div>
                  <div className="flex items-center space-x-2 mb-6">
                    <Sparkles className="h-6 w-6 text-amber-600" />
                    <h2 className="text-2xl font-semibold text-gray-900">Glow Credits</h2>
                  </div>
                  
                  <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 mb-6 border border-amber-200">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-2 mb-2">
                        <Sparkles className="h-8 w-8 text-amber-600" />
                        <span className="text-4xl font-bold text-amber-700">{totalGlowCredits}</span>
                      </div>
                      <p className="text-amber-700 font-medium">Available Glow Credits</p>
                      <p className="text-sm text-amber-600 mt-2">Earn credits with every journey and redeem for future experiences</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">How to Earn Credits</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                        <Heart className="h-6 w-6 text-rose-500" />
                        <div>
                          <p className="font-medium text-gray-900">Complete a Journey</p>
                          <p className="text-sm text-gray-600">Earn 25-100 credits per experience</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                        <Star className="h-6 w-6 text-amber-500" />
                        <div>
                          <p className="font-medium text-gray-900">Leave a Review</p>
                          <p className="text-sm text-gray-600">Earn 10 credits for honest feedback</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <div className="flex items-center space-x-2 mb-6">
                    <Settings className="h-6 w-6 text-amber-600" />
                    <h2 className="text-2xl font-semibold text-gray-900">Settings</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded border-gray-300 text-amber-600 focus:ring-amber-500" defaultChecked />
                          <span className="text-gray-700">Email notifications for booking updates</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded border-gray-300 text-amber-600 focus:ring-amber-500" defaultChecked />
                          <span className="text-gray-700">Special offers and new journey announcements</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded border-gray-300 text-amber-600 focus:ring-amber-500" />
                          <span className="text-gray-700">SMS reminders for upcoming journeys</span>
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy</h3>
                      <div className="space-y-3">
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded border-gray-300 text-amber-600 focus:ring-amber-500" defaultChecked />
                          <span className="text-gray-700">Allow profile to be visible to other travelers</span>
                        </label>
                        <label className="flex items-center space-x-3">
                          <input type="checkbox" className="rounded border-gray-300 text-amber-600 focus:ring-amber-500" />
                          <span className="text-gray-700">Share journey photos in community gallery</span>
                        </label>
                      </div>
                    </div>
                    
                    <div className="pt-6 border-t border-gray-200">
                      <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-3 rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-200">
                        Save Settings
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccountManagement;