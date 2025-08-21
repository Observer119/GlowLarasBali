import React, { useState } from 'react';
import { X, Star, Clock, Users, MapPin, Check, Calendar, Minus, Plus } from 'lucide-react';
import { Package } from '../types';
import { useBooking } from '../contexts/BookingContext';

interface PackageDetailsProps {
  package: Package;
  isOpen: boolean;
  onClose: () => void;
  onBookNow: () => void;
}

const PackageDetails: React.FC<PackageDetailsProps> = ({ package: pkg, isOpen, onClose, onBookNow }) => {
  const { participants, selectedDate, setParticipants, setSelectedDate, setSelectedPackage } = useBooking();
  const [activeTab, setActiveTab] = useState('overview');

  const handleBookNow = () => {
    setSelectedPackage(pkg);
    onBookNow();
  };

  const handleParticipantChange = (change: number) => {
    const newCount = Math.max(1, Math.min(pkg.max_participants, participants + change));
    setParticipants(newCount);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'Challenging':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'includes', label: 'What\'s Included' },
    { id: 'booking', label: 'Book Now' }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />

        <div className="relative bg-white rounded-xl max-w-4xl w-full shadow-xl transform transition-all">
          {/* Header */}
          <div className="relative">
            <img
              src={pkg.image_url}
              alt={pkg.name}
              className="w-full h-64 object-cover rounded-t-xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h2>
                    <div className="flex items-center space-x-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(pkg.difficulty_level)}`}>
                        {pkg.difficulty_level}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{pkg.rating}</span>
                        <span className="text-gray-500">({pkg.reviews_count} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900">${pkg.price}</div>
                    <div className="text-sm text-gray-500">per person</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-sky-500 text-sky-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="p-6 max-h-96 overflow-y-auto">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Description</h3>
                  <p className="text-gray-600 leading-relaxed">{pkg.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Clock className="h-5 w-5 text-sky-600" />
                    <div>
                      <div className="font-medium text-gray-900">Duration</div>
                      <div className="text-sm text-gray-500">{pkg.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Users className="h-5 w-5 text-sky-600" />
                    <div>
                      <div className="font-medium text-gray-900">Group Size</div>
                      <div className="text-sm text-gray-500">Max {pkg.max_participants} people</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <MapPin className="h-5 w-5 text-sky-600" />
                    <div>
                      <div className="font-medium text-gray-900">Location</div>
                      <div className="text-sm text-gray-500">{pkg.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'includes' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pkg.includes.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'booking' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Participants
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleParticipantChange(-1)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <div className="px-4 py-2 border border-gray-300 rounded-lg min-w-16 text-center">
                      {participants}
                    </div>
                    <button
                      onClick={() => handleParticipantChange(1)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Maximum {pkg.max_participants} participants
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Price per person:</span>
                    <span className="font-medium">${pkg.price}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Participants:</span>
                    <span className="font-medium">{participants}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between items-center">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-xl font-bold text-sky-600">${pkg.price * participants}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                Total: <span className="text-xl font-bold text-gray-900">${pkg.price * participants}</span>
              </div>
              <button
                onClick={handleBookNow}
                disabled={!selectedDate}
                className="bg-gradient-to-r from-glow to-teal text-white px-6 py-3 rounded-lg hover:from-glow/90 hover:to-teal/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Book This Adventure
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;