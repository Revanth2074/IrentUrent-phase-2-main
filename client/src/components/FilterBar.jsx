import React, { useState } from 'react';
import { MapPin, Home, DollarSign, BedDouble, Bath, Sliders, X } from 'lucide-react';

export default function FilterBar({
  filters,
  onChange,
  onReset,
  cities = [],
}) {
  const {
    city = 'All',
    status = 'All',
    type = 'All',
    minBeds = '',
    maxRent = '',
    minBaths = '',
  } = filters;

  const [priceRange, setPriceRange] = useState(10000);

  const bedOptions = ['Any', '1+', '2+', '3+', '4+'];
  const bathOptions = ['Any', '1+', '2+', '3+', '4+'];

  const handleBedSelect = (val) => {
    onChange('minBeds', val === 'Any' ? '' : val.replace('+', ''));
  };

  const handleBathSelect = (val) => {
    onChange('minBaths', val === 'Any' ? '' : val.replace('+', ''));
  };

  const getActiveBed = () => {
    if (!minBeds) return 'Any';
    return `${minBeds}+`;
  };

  const getActiveBath = () => {
    if (!minBaths) return 'Any';
    return `${minBaths}+`;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-6 sticky top-[110px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">Filters</h3>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#C5A059] hover:text-[#a8863d] transition-colors"
        >
          Clear All
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
          Location
        </label>
        <select
          value={city}
          onChange={(e) => onChange('city', e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg bg-white border border-gray-200 text-sm text-gray-800 focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059]/30 transition-colors cursor-pointer"
        >
          <option value="All">City, State or Zip</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Listing Status */}
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wider">
          <Sliders className="w-3.5 h-3.5 text-[#C5A059]" />
          Listing Status
        </label>
        <select
          value={status}
          onChange={(e) => onChange('status', e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg bg-white border border-gray-200 text-sm text-gray-800 focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059]/30 transition-colors cursor-pointer"
        >
          <option value="All">All Statuses</option>
          <option value="Available">Available / For Rent</option>
          <option value="Sold">Sold</option>
          <option value="Listing Removed">Listing Removed / Off Market</option>
        </select>
      </div>

      {/* Property Type */}
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wider">
          <Home className="w-3.5 h-3.5 text-[#C5A059]" />
          Property Type
        </label>
        <select
          value={type}
          onChange={(e) => onChange('type', e.target.value)}
          className="w-full px-3 py-2.5 rounded-lg bg-white border border-gray-200 text-sm text-gray-800 focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059]/30 transition-colors cursor-pointer"
        >
          <option value="All">All Types</option>
          <option value="Townhouse">Townhome</option>
          <option value="Single Family">Single Family</option>
          <option value="Apartment">Apartment</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-[#C5A059] uppercase tracking-wider">
          <DollarSign className="w-3.5 h-3.5" />
          Price Range
        </label>
        <input
          type="range"
          min={1000}
          max={10000}
          step={500}
          value={priceRange}
          onChange={(e) => {
            setPriceRange(Number(e.target.value));
            onChange('maxRent', e.target.value === '10000' ? '' : e.target.value);
          }}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#C5A059]"
          style={{
            background: `linear-gradient(to right, #C5A059 ${((priceRange - 1000) / 9000) * 100}%, #e5e7eb ${((priceRange - 1000) / 9000) * 100}%)`
          }}
        />
        <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
          <span>$1,000</span>
          <span>${priceRange >= 10000 ? '10,000+' : priceRange.toLocaleString()}</span>
        </div>
      </div>

      {/* Bedrooms */}
      <div className="space-y-2.5">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wider">
          <BedDouble className="w-3.5 h-3.5 text-[#C5A059]" />
          Bedrooms
        </label>
        <div className="flex gap-1.5">
          {bedOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => handleBedSelect(opt)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all border ${
                getActiveBed() === opt
                  ? 'bg-[#C5A059] text-white border-[#C5A059] shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#C5A059]/50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Bathrooms */}
      <div className="space-y-2.5">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wider">
          <Bath className="w-3.5 h-3.5 text-[#C5A059]" />
          Bathrooms
        </label>
        <div className="flex gap-1.5">
          {bathOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => handleBathSelect(opt)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all border ${
                getActiveBath() === opt
                  ? 'bg-[#C5A059] text-white border-[#C5A059] shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#C5A059]/50'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div className="space-y-2">
        <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 uppercase tracking-wider">
          <Sliders className="w-3.5 h-3.5 text-[#C5A059]" />
          Amenities
        </label>
        <select
          className="w-full px-3 py-2.5 rounded-lg bg-white border border-gray-200 text-sm text-gray-800 focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059]/30 transition-colors cursor-pointer"
        >
          <option>Select Amenities</option>
          <option>Garage</option>
          <option>In-Unit Laundry</option>
          <option>Central A/C</option>
          <option>Pet Friendly</option>
        </select>
      </div>

      {/* Apply Button */}
      <button
        onClick={() => {/* filters are applied live */}}
        className="w-full py-3 rounded-xl bg-[#C5A059] hover:bg-[#b3923e] text-white text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
      >
        <Sliders className="w-4 h-4" />
        APPLY FILTERS
      </button>
    </div>
  );
}
