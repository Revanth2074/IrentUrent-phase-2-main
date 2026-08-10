import React, { useState, useEffect } from 'react';
import {
  X, MapPin, Bed, Bath, Maximize2, Calendar,
  ChevronLeft, ChevronRight, CheckCircle, Phone,
  Mail, Heart, Share2, ExternalLink, Home, Zap, Droplets, Wind
} from 'lucide-react';

// Placeholder image gradients for each "photo slot"
const PHOTO_GRADIENTS = [
  { from: '#C5A059', to: '#8B6914', label: 'Living Room' },
  { from: '#374151', to: '#1F2937', label: 'Kitchen' },
  { from: '#5B4A2E', to: '#3D3020', label: 'Master Bedroom' },
  { from: '#2D4A3E', to: '#1A2E27', label: 'Bathroom' },
  { from: '#4A3728', to: '#2E2018', label: 'Backyard' },
];

export default function PropertyDetailModal({ property, onClose }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [liked, setLiked] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  if (!property) return null;

  const {
    address_line1,
    city,
    state = 'PA',
    zip_code,
    bedrooms,
    bathrooms,
    sqft,
    year_built,
    status,
    current_monthly_rent,
    initial_monthly_rent,
    sold_price,
    zillow_url,
    property_type,
    availability_date,
  } = property;

  const isAvailable = status === 'Available' || status === 'Listed for Rent';

  let rentHeader = 'Monthly Rent';
  let rentDisplay = '—';
  let rentSub = null;
  if (current_monthly_rent) {
    rentDisplay = `$${Number(current_monthly_rent).toLocaleString()}`;
    rentSub = 'per month';
  } else if (initial_monthly_rent) {
    rentDisplay = `$${Number(initial_monthly_rent).toLocaleString()}`;
    rentSub = 'per month';
  } else if (sold_price) {
    rentHeader = 'Sold Price';
    rentDisplay = `$${Number(sold_price).toLocaleString()}`;
    rentSub = 'Sold Valuation';
  } else if (status === 'Listing Removed' || status === 'Off Market') {
    rentHeader = 'Listing Status';
    rentDisplay = 'Off Market';
  } else {
    rentHeader = 'Listing Status';
    rentDisplay = status || 'Contact for Details';
  }

  const prevPhoto = () => setActivePhoto((p) => (p - 1 + PHOTO_GRADIENTS.length) % PHOTO_GRADIENTS.length);
  const nextPhoto = () => setActivePhoto((p) => (p + 1) % PHOTO_GRADIENTS.length);

  const specs = [
    { icon: <Bed className="w-5 h-5" />, label: 'Bedrooms', value: bedrooms ?? '—' },
    { icon: <Bath className="w-5 h-5" />, label: 'Bathrooms', value: bathrooms ?? '—' },
    { icon: <Maximize2 className="w-5 h-5" />, label: 'Square Feet', value: sqft ? sqft.toLocaleString() : '—' },
    { icon: <Calendar className="w-5 h-5" />, label: 'Year Built', value: year_built ?? '2020+' },
  ];

  const amenities = [
    { icon: <Zap className="w-4 h-4" />, text: 'Modern electrical & smart home wiring' },
    { icon: <Wind className="w-4 h-4" />, text: 'Central A/C & heating' },
    { icon: <Droplets className="w-4 h-4" />, text: 'In-unit laundry hookups' },
    { icon: <Home className="w-4 h-4" />, text: 'Attached garage' },
    { icon: <CheckCircle className="w-4 h-4" />, text: 'Gourmet kitchen with modern appliances' },
    { icon: <CheckCircle className="w-4 h-4" />, text: 'Direct landlord — no agency fees' },
  ];

  return (
    <div className="fixed inset-0 z-[100] bg-white overflow-y-auto animate-fadeIn">
      {/* ── Top Nav Bar ─────────────────────────────────── */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-semibold">
            {property_type || 'Townhome'}
          </span>
          <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
            isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
          }`}>
            {isAvailable ? 'Available' : status}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLiked(!liked)}
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
              liked ? 'bg-red-50 border-red-200 text-red-500' : 'border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-400'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
          <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-gray-700 transition-colors ml-1"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* ── Main Content ─────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">

        {/* ── Photo Gallery ─────────────────────────────── */}
        <div className="space-y-3">
          {/* Main large photo */}
          <div className="relative h-[420px] sm:h-[500px] rounded-2xl overflow-hidden group">
            <div
              className="absolute inset-0 transition-all duration-500"
              style={{
                background: `linear-gradient(135deg, ${PHOTO_GRADIENTS[activePhoto].from}, ${PHOTO_GRADIENTS[activePhoto].to})`
              }}
            >
              {/* Decorative building overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <svg width="300" height="200" viewBox="0 0 300 200" fill="white">
                  <rect x="30" y="60" width="50" height="140" rx="3" />
                  <rect x="90" y="30" width="60" height="170" rx="3" />
                  <rect x="160" y="50" width="55" height="150" rx="3" />
                  <rect x="225" y="70" width="45" height="130" rx="3" />
                  <rect x="98" y="40" width="10" height="15" rx="1" />
                  <rect x="118" y="40" width="10" height="15" rx="1" />
                  <rect x="98" y="65" width="10" height="15" rx="1" />
                  <rect x="118" y="65" width="10" height="15" rx="1" />
                  <rect x="98" y="90" width="10" height="15" rx="1" />
                  <rect x="118" y="90" width="10" height="15" rx="1" />
                </svg>
              </div>
              {/* Photo label */}
              <div className="absolute bottom-5 left-5">
                <span className="bg-black/50 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {PHOTO_GRADIENTS[activePhoto].label}
                </span>
              </div>
            </div>

            {/* Navigation arrows */}
            <button
              onClick={prevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg text-gray-700 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg text-gray-700 hover:bg-white transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Photo counter */}
            <div className="absolute top-4 right-4 bg-black/50 text-white text-xs font-mono px-3 py-1 rounded-full backdrop-blur-sm">
              {activePhoto + 1} / {PHOTO_GRADIENTS.length}
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-3">
            {PHOTO_GRADIENTS.map((g, i) => (
              <button
                key={i}
                onClick={() => setActivePhoto(i)}
                className={`relative flex-1 h-20 rounded-xl overflow-hidden transition-all ${
                  activePhoto === i ? 'ring-2 ring-[#C5A059] ring-offset-2' : 'opacity-60 hover:opacity-90'
                }`}
                style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
              >
                <span className="absolute bottom-1.5 left-1.5 text-white text-[10px] font-medium bg-black/40 px-1.5 py-0.5 rounded-md backdrop-blur-sm">
                  {g.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Property Info Grid ────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Title & Address */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
                {property_type || 'Modern Townhome'} {city ? `in ${city}` : ''}
              </h1>
              <p className="flex items-center gap-1.5 text-gray-500 mt-2 text-sm">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                {address_line1}{city ? `, ${city}, ${state} ${zip_code || ''}` : ''}
              </p>
            </div>

            {/* Spec Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {specs.map((s, i) => (
                <div key={i} className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
                  <div className="flex justify-center text-[#C5A059] mb-2">{s.icon}</div>
                  <div className="text-xl font-bold text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900">About This Property</h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Welcome to this beautifully crafted {property_type?.toLowerCase() || 'townhome'} located in the heart of {city || 'Pennsylvania'}.
                Built in {year_built || '2022'}, this property features high-end finishes, an open-concept layout,
                and modern amenities throughout. With {bedrooms ?? '3'} bedrooms and {bathrooms ?? '2'} bathrooms across{' '}
                {sqft ? sqft.toLocaleString() : '1,800'} square feet, there's plenty of space for comfortable living.
                Managed directly by IRENTURENT — no middlemen, no agency fees.
              </p>
            </div>

            {/* Amenities */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-gray-900">Amenities & Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {amenities.map((a, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-8 h-8 rounded-lg bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059] shrink-0">
                      {a.icon}
                    </div>
                    {a.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Pricing & Contact */}
          <div className="space-y-5">
            {/* Price Card */}
            <div className="bg-gray-900 text-white rounded-2xl p-6 space-y-4 sticky top-[90px]">
              <div>
                <div className="text-xs text-gray-400 uppercase tracking-wider font-mono">{rentHeader}</div>
                <div className="text-3xl font-bold text-[#C5A059] mt-1">{rentDisplay}</div>
                {rentSub && <div className="text-xs text-gray-400 mt-0.5">{rentSub}</div>}
              </div>

              {availability_date && (
                <div className="bg-white/10 rounded-xl px-4 py-2.5 text-xs font-mono">
                  <span className="text-gray-400">Available: </span>
                  <span className="text-green-400 font-semibold">
                    {availability_date.toLowerCase() === 'now' ? 'Immediately' : availability_date}
                  </span>
                </div>
              )}

              {/* CTA Buttons */}
              <div className="space-y-2.5 pt-2">
                <a
                  href="/#contact"
                  onClick={onClose}
                  className="w-full py-3.5 rounded-xl bg-[#C5A059] hover:bg-[#b3923e] text-black font-bold text-sm text-center block transition-all"
                >
                  Book a Tour
                </a>
                {zillow_url && (
                  <a
                    href={zillow_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm text-center flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Listing on Zillow
                  </a>
                )}
                <a
                  href="/#contact"
                  onClick={onClose}
                  className="w-full py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold text-sm text-center block transition-all"
                >
                  Request Info
                </a>
              </div>

              {/* Contact Details */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Direct landlord line</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Response within 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
