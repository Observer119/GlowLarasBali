import React, { useState, useMemo } from 'react';
import { Search, Filter, Sparkles, Flower2 } from 'lucide-react';
import Navigation from '../src/components/Navigation';
import PackageCard from '../src/components/PackageCard';
import PackageDetails from '../src/components/PackageDetails';
import Footer from '../src/components/Footer';
import { mockPackages } from '../lib/supabaseClient';
import { Package } from '../src/types';

const PackagesPage: React.FC = () => {
  const [packages] = useState<Package[]>(mockPackages);
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Filter packages based on search and category
  const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      const matchesSearch = !searchQuery || 
        pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = categoryFilter === 'All' || pkg.category === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });
  }, [packages, searchQuery, categoryFilter]);

  const handlePackageClick = (pkg: Package) => {
    setSelectedPackage(pkg);
    setIsDetailsOpen(true);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryFilter = (category: string) => {
    setCategoryFilter(category);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        onSearch={handleSearch}
        onCategoryFilter={handleCategoryFilter}
        activeCategory={categoryFilter}
      />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-sand via-coral/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* Package Listings */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'All Adventures'}
              </h2>
              <p className="text-gray-600 mt-2">
                {filteredPackages.length} experience{filteredPackages.length !== 1 ? 's' : ''} available
              </p>
            </div>
            
            {/* Sort Options */}
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-glow focus:border-transparent">
                <option>Sort by: Popularity</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
                <option>Duration</option>
              </select>
            </div>
          </div>

          {/* Package Grid */}
          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 scroll-fade-in">
              {filteredPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  package={pkg}
                  onClick={handlePackageClick}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-6">
                <Search className="mx-auto h-16 w-16" />
              </div>
              <h3 className="text-xl font-medium text-gray-900 mb-2">No adventures found</h3>
              <p className="text-gray-500">Try adjusting your search terms or browse our featured packages.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />

      {/* Package Details Modal */}
      {selectedPackage && (
        <PackageDetails
          package={selectedPackage}
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
          onBookNow={() => {
            setIsDetailsOpen(false);
            window.location.href = '/booking';
          }}
        />
      )}
    </div>
  );
};

export default PackagesPage;