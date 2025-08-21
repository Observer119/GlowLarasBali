import React from 'react';
import { Star, Clock, Users, MapPin, ArrowRight, Flower2, Sparkles } from 'lucide-react';
import { Package } from '../types';

interface PackageCardProps {
  package: Package;
  onClick: (pkg: Package) => void;
}

const PackageCard: React.FC<PackageCardProps> = ({ package: pkg, onClick }) => {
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

  return (
    <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer transform hover:-translate-y-2 hover:shadow-glow/20">
      <div className="relative overflow-hidden">
        <img
          src={pkg.image_url}
          alt={pkg.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Gradient top border */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-glow via-ocean to-teal" />
        
        {/* Floating elements */}
        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Flower2 className="h-5 w-5 text-white/80" />
        </div>
        
        <div className="absolute top-4 left-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(pkg.difficulty_level)}`}>
            {pkg.difficulty_level}
          </span>
        </div>
        
        <div className="absolute top-4 right-4 bg-gradient-to-r from-white/95 to-sand/95 backdrop-blur-sm rounded-full px-3 py-1 shadow-md border border-teal/30">
          <div className="flex items-center space-x-1">
            <Sparkles className="h-3 w-3 text-glow" />
            <span className="text-sm font-bold text-umber">${pkg.price}</span>
          </div>
        </div>
        
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-umber/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6 relative">
        {/* Background glow */}
        <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-glow to-ocean opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-500" />
        
        <div className="flex items-center justify-between mb-2">
          <span className="inline-flex items-center space-x-1 px-3 py-1 bg-gradient-to-r from-teal/20 to-glow/20 text-umber text-xs rounded-full font-medium">
            <Flower2 className="h-3 w-3" />
            <span>{pkg.category}</span>
          </span>
          <div className="flex items-center space-x-1">
            <Flower2 className="h-4 w-4 text-gold fill-current" />
            <span className="text-sm font-medium text-gray-700">{pkg.rating}</span>
            <span className="text-sm text-gray-500">({pkg.reviews_count})</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-2">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-umber transition-colors">
            {pkg.name}
          </h3>
          <Sparkles className="h-4 w-4 text-ocean opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 group-hover:text-gray-700 transition-colors flex items-center">
          <Flower2 className="h-3 w-3 mr-2 text-teal/70" />
          {pkg.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="h-4 w-4 mr-2" />
            <span>{pkg.duration}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <Users className="h-4 w-4 mr-2" />
            <span>Max {pkg.max_participants} participants</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{pkg.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="text-xl font-bold text-gray-900">
            ${pkg.price}
            <span className="text-sm font-normal text-gray-500 ml-1">per person</span>
          </div>
          <button
            onClick={() => onClick(pkg)}
            className="group/btn flex items-center space-x-2 bg-gradient-to-r from-glow to-teal text-white px-4 py-2 rounded-lg hover:from-glow/90 hover:to-teal/90 transition-all duration-200 group-hover:shadow-lg"
          >
            <Sparkles className="h-3 w-3 group-hover/btn:rotate-12 transition-transform duration-300" />
            <span>Book Now</span>
            <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;