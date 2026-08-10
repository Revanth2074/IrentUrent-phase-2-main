import React from 'react';
import { Heart, MapPin, Bed, Bath, Maximize2, ArrowRight, ExternalLink } from 'lucide-react';

export default function PropertyCard({ property, onSelect }) {
  if (!property) return null;

  const {
    address_line1,
    city,
    state = 'PA',
    zip_code,
    bedrooms,
    bathrooms,
    sqft,
    status,
    current_monthly_rent,
    initial_monthly_rent,
    sold_price,
    zillow_url,
    property_type,
  } = property;

  // Determine displayed price based on dataset
  const hasRent = Boolean(current_monthly_rent || initial_monthly_rent);
  let priceDisplay = '—';
  let priceSubtitle = '';

  if (current_monthly_rent) {
    priceDisplay = `$${Number(current_monthly_rent).toLocaleString()}`;
    priceSubtitle = '/mo';
  } else if (initial_monthly_rent) {
    priceDisplay = `$${Number(initial_monthly_rent).toLocaleString()}`;
    priceSubtitle = '/mo';
  } else if (sold_price) {
    priceDisplay = `$${Number(sold_price).toLocaleString()}`;
    priceSubtitle = 'Sold Valuation';
  } else if (status === 'Listing Removed' || status === 'Off Market') {
    priceDisplay = 'Off Market';
  } else {
    priceDisplay = 'Contact for Details';
  }

  // Status badge
  const isAvailable = status === 'Available' || status === 'Listed for Rent';
  const badgeText = isAvailable ? 'Available' : status === 'Sold' ? 'Sold' : status || 'Listed';

  // Seeded background gradient placeholder
  const gradients = [
    'from-amber-100 via-stone-200 to-amber-50',
    'from-stone-200 via-amber-100 to-stone-100',
    'from-amber-50 via-stone-100 to-amber-200',
    'from-stone-100 via-amber-200 to-stone-200',
  ];
  const gradientIndex = Math.abs((address_line1?.length || 0) % gradients.length);

  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col group hover:shadow-lg hover:border-[#C5A059]/30 transition-all duration-300 cursor-pointer"
      onClick={() => onSelect && onSelect(property)}
    >
      {/* Image Area */}
      <div className="relative h-52 overflow-hidden">
        {/* Gradient placeholder image */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradients[gradientIndex]}`}>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-10">
            <svg width="200" height="120" viewBox="0 0 200 120" fill="currentColor" className="text-gray-600">
              <rect x="20" y="40" width="30" height="80" rx="2" />
              <rect x="60" y="20" width="35" height="100" rx="2" />
              <rect x="105" y="50" width="30" height="70" rx="2" />
              <rect x="145" y="30" width="35" height="90" rx="2" />
            </svg>
          </div>
        </div>

        {/* Favorite heart icon */}
        <button
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-md hover:bg-white transition-colors z-10"
          onClick={(e) => { e.stopPropagation(); }}
        >
          <Heart className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" />
        </button>

        {/* Status badge */}
        <div className="absolute bottom-3 left-3 z-10">
          <span className={`inline-block px-3 py-1 rounded-md text-xs font-semibold shadow-sm ${
            isAvailable
              ? 'bg-[#C5A059] text-white'
              : status === 'Sold'
              ? 'bg-gray-700 text-white'
              : 'bg-gray-200 text-gray-700'
          }`}>
            {badgeText}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col space-y-2.5">
        {/* Address + Price */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-gray-900 line-clamp-1 group-hover:text-[#C5A059] transition-colors">
              {address_line1}
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              {property_type || 'Townhouse'}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="text-base font-bold text-[#C5A059]">{priceDisplay}</span>
            {priceSubtitle && (
              <span className="text-xs text-gray-400 font-medium block">{priceSubtitle}</span>
            )}
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <span className="line-clamp-1">
            {city ? `${city}, ${state} ${zip_code || ''}` : address_line1}
          </span>
        </div>

        {/* Specs & Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-auto">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Bed className="w-3.5 h-3.5 text-gray-400" />
              <strong className="text-gray-700">{bedrooms ?? '—'}</strong> Beds
            </span>
            <span className="flex items-center gap-1">
              <Bath className="w-3.5 h-3.5 text-gray-400" />
              <strong className="text-gray-700">{bathrooms ?? '—'}</strong> Baths
            </span>
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-gray-400" />
              <strong className="text-gray-700">{sqft ? sqft.toLocaleString() : '—'}</strong> Sq Ft
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {zillow_url && (
              <a
                href={zillow_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="w-8 h-8 rounded-full border border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all shrink-0"
                title="View on Zillow"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              className="w-8 h-8 rounded-full border border-[#C5A059] flex items-center justify-center text-[#C5A059] hover:bg-[#C5A059] hover:text-white transition-all shrink-0"
              onClick={(e) => { e.stopPropagation(); onSelect && onSelect(property); }}
              title="View Details"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
