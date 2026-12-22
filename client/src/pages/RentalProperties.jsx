import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import FilterBar from '../components/FilterBar';
import PropertyDetailModal from '../components/PropertyDetailModal';
import { fetchProperties, fetchCities } from '../api/client';
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  MapPin,
  HeadphonesIcon,
  Lock,
  ArrowDownUp,
} from 'lucide-react';

export default function RentalProperties() {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 9, totalPages: 1 });
  const [loadingProperties, setLoadingProperties] = useState(true);
  const [cities, setCities] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const [filters, setFilters] = useState({
    city: 'All',
    status: 'All',
    type: searchParams.get('type') || 'All',
    search: searchParams.get('search') || '',
    maxRent: searchParams.get('maxRent') || '',
    minBeds: '',
    maxRent: '',
    minBaths: '',
    page: 1,
    limit: 9,
  });

  const [sortBy, setSortBy] = useState('newest');
  const [selectedProperty, setSelectedProperty] = useState(null);

  // Fetch cities on mount
  useEffect(() => {
    fetchCities()
      .then((data) => setCities(Array.isArray(data) ? data : []))
      .catch((err) => console.error('Failed to load cities:', err));
  }, []);

  // Fetch properties from backend API when filters or sort change
  useEffect(() => {
    setLoadingProperties(true);
    setErrorMessage('');

    fetchProperties({
      status: filters.status,
      city: filters.city,
      type: filters.type,
      search: filters.search,
      minBeds: filters.minBeds,
      maxRent: filters.maxRent,
      minBaths: filters.minBaths,
      page: filters.page,
      limit: filters.limit,
      sortBy,
    })
      .then((res) => {
        const props = Array.isArray(res) ? res : res?.properties || [];
        setProperties(props);
        setPagination({
          total: res?.pagination?.total || 0,
          page: res?.pagination?.page || filters.page,
          limit: res?.pagination?.limit || filters.limit,
          totalPages: res?.pagination?.totalPages || 1,
        });
      })
      .catch((err) => {
        console.error('Failed to load properties:', err);
        setErrorMessage('Unable to load listings from the server.');
        setProperties([]);
        setPagination({ total: 0, page: filters.page, limit: filters.limit, totalPages: 1 });
      })
      .finally(() => setLoadingProperties(false));
  }, [filters, sortBy]);

  // Sort current page results only
  const sortedProperties = [...properties].sort((a, b) => {
    if (sortBy === 'price_low') {
      const rentA = a.current_monthly_rent || a.initial_monthly_rent || 0;
      const rentB = b.current_monthly_rent || b.initial_monthly_rent || 0;
      return rentA - rentB;
    }
    if (sortBy === 'price_high') {
      const rentA = a.current_monthly_rent || a.initial_monthly_rent || 0;
      const rentB = b.current_monthly_rent || b.initial_monthly_rent || 0;
      return rentB - rentA;
    }
    return (b.id || 0) - (a.id || 0); // newest first
  });

  const totalPages = Math.max(1, pagination.totalPages);
  const currentPage = Math.min(filters.page, totalPages);
  const paginatedProperties = sortedProperties;

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));
  };

  const handleResetFilters = () => {
    setFilters({ city: 'All', status: 'All', type: 'All', search: '', minBeds: '', maxRent: '', minBaths: '', page: 1, limit: 9 });
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setFilters((prev) => ({ ...prev, page: newPage }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Page number generator with ellipsis
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1, 2, 3);
      if (currentPage > 4) pages.push('...');
      if (currentPage > 3 && currentPage < totalPages - 2) pages.push(currentPage);
      if (currentPage < totalPages - 3) pages.push('...');
      pages.push(totalPages);
    }
    return [...new Set(pages)];
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* ===== HERO SECTION ===== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-10">
        <div className="flex items-start justify-between gap-8">
          <div className="max-w-xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#C5A059] font-semibold">
              RENTALS
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Find Your Perfect Rental
            </h1>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md">
              Discover a handpicked selection of premium rental properties
              across <span className="text-[#C5A059] font-medium">Pennsylvania</span> &{' '}
              <span className="text-[#C5A059] font-medium">Florida</span>.
            </p>
          </div>

          {/* Decorative gold skyline */}
          <div className="hidden lg:block shrink-0 opacity-30">
            <svg width="280" height="140" viewBox="0 0 280 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="10" y="60" width="25" height="80" rx="2" fill="#C5A059"/>
              <rect x="40" y="40" width="30" height="100" rx="2" fill="#C5A059" opacity="0.7"/>
              <rect x="75" y="20" width="35" height="120" rx="2" fill="#C5A059"/>
              <rect x="115" y="35" width="28" height="105" rx="2" fill="#C5A059" opacity="0.5"/>
              <rect x="148" y="50" width="32" height="90" rx="2" fill="#C5A059" opacity="0.8"/>
              <rect x="185" y="25" width="30" height="115" rx="2" fill="#C5A059" opacity="0.6"/>
              <rect x="220" y="45" width="25" height="95" rx="2" fill="#C5A059" opacity="0.4"/>
              <rect x="250" y="55" width="20" height="85" rx="2" fill="#C5A059" opacity="0.3"/>
              {/* Windows */}
              <rect x="82" y="30" width="6" height="8" rx="1" fill="white" opacity="0.5"/>
              <rect x="94" y="30" width="6" height="8" rx="1" fill="white" opacity="0.5"/>
              <rect x="82" y="45" width="6" height="8" rx="1" fill="white" opacity="0.5"/>
              <rect x="94" y="45" width="6" height="8" rx="1" fill="white" opacity="0.5"/>
              <rect x="82" y="60" width="6" height="8" rx="1" fill="white" opacity="0.5"/>
              <rect x="94" y="60" width="6" height="8" rx="1" fill="white" opacity="0.5"/>
              <rect x="192" y="35" width="6" height="8" rx="1" fill="white" opacity="0.4"/>
              <rect x="202" y="35" width="6" height="8" rx="1" fill="white" opacity="0.4"/>
              <rect x="192" y="50" width="6" height="8" rx="1" fill="white" opacity="0.4"/>
              <rect x="202" y="50" width="6" height="8" rx="1" fill="white" opacity="0.4"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT: SIDEBAR + CARDS ===== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar */}
          <aside className="w-full lg:w-[260px] shrink-0">
            <FilterBar
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              cities={cities}
            />
          </aside>

          {/* Right Content */}
          <main className="flex-1 space-y-6">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-gray-600">
                <strong className="text-gray-900">{pagination.total}</strong> Properties Found
              </p>

              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 text-sm focus:border-[#C5A059] focus:outline-none cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Property Grid */}
            {loadingProperties ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="h-80 bg-gray-100 rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : paginatedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {paginatedProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onSelect={(p) => setSelectedProperty(p)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                <p className="text-gray-500 text-sm">No properties match your current filters. Try adjusting your search criteria.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-1.5 pt-6">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage <= 1}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#C5A059] hover:text-[#C5A059] disabled:opacity-30 disabled:cursor-not-allowed transition-colors bg-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {getPageNumbers().map((pNum, i) =>
                  pNum === '...' ? (
                    <span key={`ellipsis-${i}`} className="w-10 h-10 flex items-center justify-center text-gray-400 text-sm">
                      …
                    </span>
                  ) : (
                    <button
                      key={pNum}
                      onClick={() => handlePageChange(pNum)}
                      className={`w-10 h-10 rounded-lg text-sm font-semibold transition-all ${
                        pNum === currentPage
                          ? 'bg-[#C5A059] text-white shadow-sm'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-[#C5A059] hover:text-[#C5A059]'
                      }`}
                    >
                      {pNum}
                    </button>
                  )
                )}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages}
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-[#C5A059] hover:text-[#C5A059] disabled:opacity-30 disabled:cursor-not-allowed transition-colors bg-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* ===== TRUST BAR ===== */}
      <div className="border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Trust Item 1 */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Verified Properties</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Every property is carefully screened for quality and safety.
                </p>
              </div>
            </div>

            {/* Trust Item 2 */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-[#C5A059]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Premium Locations</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Top neighborhoods in Pennsylvania & Florida.
                </p>
              </div>
            </div>

            {/* Trust Item 3 */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center shrink-0">
                <HeadphonesIcon className="w-6 h-6 text-[#C5A059]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Expert Support</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Personalized assistance throughout your journey.
                </p>
              </div>
            </div>

            {/* Trust Item 4 */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 flex items-center justify-center shrink-0">
                <Lock className="w-6 h-6 text-[#C5A059]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Secure Process</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  A seamless and secure rental experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Property Detail Modal */}
      {selectedProperty && (
        <PropertyDetailModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}
