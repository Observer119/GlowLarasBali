import React, { useState, useMemo } from 'react';
import { Search, Filter, Sparkles, Flower2, ArrowLeft } from 'lucide-react';
import PackageCard from './PackageCard';
import { mockPackages } from '../lib/supabase';
import { Package } from '../types';

interface ExperiencesPageProps {
  searchQuery: string;
  onPackageSelect: (pkg: Package) => void;
  onBack: () => void;
}

const ExperiencesPage: React.FC<ExperiencesPageProps> = ({ 
  searchQuery, 
  onPackageSelect, 
  onBack 
}) => {
  const [packages] = useState<Package[]>(mockPackages);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('popularity');

  const categories = ['All', 'Spiritual Retreat', 'Beach Retreat', 'Adventure', 'Cultural', 'Wellness', 'Nature', 'Culinary'];

  // Filter and sort packages
  const filteredPackages = useMemo(() => {
    let filtered = packages.filter((pkg) => {
      const matchesSearch = !localSearchQuery || 
        pkg.name.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
        pkg.description.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
        pkg.category.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
        pkg.location.toLowerCase().includes(localSearchQuery.toLowerCase());
      
      const matchesCategory = categoryFilter === 'All' || pkg.category === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });

    // Sort packages
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'duration':
        filtered.sort((a, b) => {
          const getDays = (duration: string) => {
            if (duration.includes('3 days')) return 3;
            if (duration.includes('Full Day')) return 1;
            return 0;
          };
          return getDays(b.duration) - getDays(a.duration);
        });
        break;
      default: // popularity
        filtered.sort((a, b) => b.reviews_count - a.reviews_count);
    }

    return filtered;
  }, [packages, localSearchQuery, categoryFilter, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  // Separate packages by type
  const threeDayPackages = filteredPackages.filter(pkg => pkg.duration.includes('3 days'));
  const fullDayPackages = filteredPackages.filter(pkg => pkg.duration.includes('Full Day'));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-b from-sand via-teal/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <button
              onClick={onBack}
              className="flex items-center space-x-2 text-teal hover:text-ocean transition-colors mr-6"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Home</span>
            </button>
          </div>
          
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Flower2 className="h-8 w-8 text-teal" />
              <h1 className="text-4xl font-bold text-gray-900">All Experiences</h1>
              <Sparkles className="h-6 w-6 text-ocean" />
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover all our curated Bali experiences designed for self-love and soulful journeys
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                  placeholder="Search experiences..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal focus:border-transparent"
                />
              </div>
            </form>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              {/* Category Filter */}
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              {/* Sort Filter */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal focus:border-transparent"
              >
                <option value="popularity">Sort by: Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="duration">Duration</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4">
            <p className="text-gray-600">
              {filteredPackages.length} experience{filteredPackages.length !== 1 ? 's' : ''} found
              {localSearchQuery && ` for "${localSearchQuery}"`}
              {categoryFilter !== 'All' && ` in ${categoryFilter}`}
            </p>
          </div>
        </div>
      </section>

      {/* Package Listings */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* 3-Day Packages */}
          {threeDayPackages.length > 0 && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">3-Day Transformative Journeys</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Deep immersion experiences for profound transformation and spiritual awakening
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {threeDayPackages.map((pkg) => (
                  <PackageCard
                    key={pkg.id}
                    package={pkg}
                    onClick={onPackageSelect}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Full Day Packages */}
          {fullDayPackages.length > 0 && (
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Full-Day Adventures</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Single-day experiences for focused exploration and cultural immersion
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {fullDayPackages.map((pkg) => (
                  <PackageCard
                    key={pkg.id}
                    package={pkg}
                    onClick={onPackageSelect}
                  />
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {filteredPackages.length === 0 && (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-6">
                <Search className="mx-auto h-16 w-16" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No experiences found</h3>
              <p className="text-gray-500 mb-6">Try adjusting your search terms or filters.</p>
              <button
                onClick={() => {
                  setLocalSearchQuery('');
                  setCategoryFilter('All');
                }}
                className="text-teal hover:text-ocean font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ExperiencesPage;