import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatsBar from '../components/StatsBar';
import PropertyCard from '../components/PropertyCard';
import ServiceAreaMap from '../components/ServiceAreaMap';
import PropertyDetailModal from '../components/PropertyDetailModal';
import { fetchStats, fetchAvailableProperties, fetchProperties } from '../api/client';
import {
  ArrowRight,
  MapPin,
  Home as HomeIcon,
  Wallet,
  Search,
  Calendar,
  ChevronDown,
  ShieldCheck,
  Wrench,
  Building,
  Users,
  Send,
  CheckCircle2
} from 'lucide-react';
import bgTownhomes from '../assets/bg-townhomes.jpg';

export default function Home() {
  const [stats, setStats] = useState(null);
  const [availableListings, setAvailableListings] = useState([]);
  const [loadingAvailable, setLoadingAvailable] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [activeMapCity, setActiveMapCity] = useState('Phoenixville');

  // Search filter states
  const [searchLocation, setSearchLocation] = useState('');
  const [locationOptions, setLocationOptions] = useState([]);
  const [locationFocused, setLocationFocused] = useState(false);
  const [activeLocationIndex, setActiveLocationIndex] = useState(0);
  const [propertyType, setPropertyType] = useState('Townhome');
  const [selectedBudget, setSelectedBudget] = useState('');

  // Contact form state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferredTown: 'Phoenixville',
    moveInDate: '',
    comments: '',
  });

  useEffect(() => {
    fetchStats()
      .then((data) => setStats(data))
      .catch((err) => console.error('Failed to load stats:', err));

    fetchProperties({ limit: 200 })
      .then((data) => {
        const rows = Array.isArray(data) ? data : data?.properties || [];
        const grouped = new Map();
        rows.forEach((property) => {
          const city = String(property.city || '').trim();
          const zip = String(property.zip_code || property.zip || '').trim();
          if (city) {
            const key = `city:${city.toLowerCase()}`;
            const current = grouped.get(key) || { value: city, label: city, kind: 'City', count: 0 };
            current.count += 1;
            grouped.set(key, current);
          }
          if (zip) {
            const key = `zip:${zip}`;
            const current = grouped.get(key) || { value: zip, label: zip, kind: 'ZIP', city, count: 0 };
            current.count += 1;
            grouped.set(key, current);
          }
        });
        setLocationOptions([...grouped.values()].sort((a, b) => a.kind.localeCompare(b.kind) || a.label.localeCompare(b.label)));
      })
      .catch((err) => console.error('Failed to load location suggestions:', err));

    fetchAvailableProperties()
      .then((data) => {
        setAvailableListings(Array.isArray(data) ? data : []);
        setLoadingAvailable(false);
      })
      .catch((err) => {
        console.error('Failed to load available properties:', err);
        setLoadingAvailable(false);
      });
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const filteredLocations = locationOptions.filter((option) => {
    const query = searchLocation.trim().toLowerCase();
    return !query || option.label.toLowerCase().includes(query) || (option.city || '').toLowerCase().includes(query);
  }).slice(0, 8);

  const selectLocation = (option) => {
    setSearchLocation(option.label);
    setLocationFocused(false);
    setActiveLocationIndex(0);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchLocation.trim()) params.set('search', searchLocation.trim());
    if (propertyType && propertyType !== 'All') params.set('type', propertyType === 'Townhome' ? 'Townhouse' : propertyType);
    if (selectedBudget) params.set('maxRent', selectedBudget);
    window.location.href = `/properties?${params.toString()}`;
  };

  return (
    <div className="relative min-h-screen bg-[#0A0F14] text-slate-100 pb-20 overflow-x-hidden">
      {/* ==========================================
          FIXED HIGH-RESOLUTION HERO BACKGROUND (IMAGE 2)
          Cinematic Blue-Hour Night Ambience & Warm Interior Lights
          ========================================== */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img
          src={bgTownhomes}
          alt="Cinematic Luxury Townhomes at Night"
          className="w-full h-full object-cover object-top sm:object-center brightness-140 contrast-115"
        />
        {/* Requirement 3: Left-to-Right Lightened Gradient Overlay for High Visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />
      </div>

      {/* ==========================================
          1. HERO SECTION (Matching Layout & Hierarchy)
          ========================================== */}
      <section className="relative min-h-[92vh] pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-visible border-b border-white/10 z-20">
        {/* Vertical SCROLL Indicator (Right Edge) */}
        <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-4 text-slate-300">
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase rotate-90 origin-center translate-y-6 text-[#C5A059] font-bold">
            SCROLL
          </span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-[#C5A059] to-transparent mt-8" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-bounce" />
        </div>

        {/* Main Hero Content Box */}
        <div className="max-w-7xl mx-auto w-full relative z-10 my-auto pt-4 pb-2 space-y-8">
          <div className="max-w-2xl space-y-6">
            {/* Label tag */}
            <div className="flex items-center gap-3">
              <span className="inline-block w-8 h-[1px] bg-[#C5A059]"></span>
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
                Curated Luxury Residences
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-luxury font-bold text-white tracking-tight leading-[1.1]">
              Your Dream Home<br />

              <span className="text-[#C5A059] font-script-italic text-5xl sm:text-6xl lg:text-7xl">
                Starts Here
              </span>
            </h1>

            {/* Sub-description */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans max-w-xl">
              Curated luxury residences designed for refined living
              and long-term value across{' '}
              <span className="text-[#C5A059] font-medium">Pennsylvania</span> and{' '}
              <span className="text-[#C5A059] font-medium">Florida</span>.
            </p>


            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {/* Solid Gold Primary Button */}
              <Link
                to="/properties"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#B38F40] hover:from-[#E6C048] hover:to-[#D4AF37] text-black font-bold text-xs font-mono uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                EXPLORE PROPERTIES
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Outline Secondary Button */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded bg-black/70 hover:bg-black border border-[#C5A059]/70 hover:border-[#C5A059] text-white text-xs font-mono font-semibold uppercase tracking-wider transition-all duration-300 backdrop-blur-md"
              >
                <Calendar className="w-4 h-4 text-[#C5A059]" />
                BOOK CONSULTATION
              </a>
            </div>
          </div>

          {/* ==========================================
              FLOATING PROPERTY SEARCH BAR (Moved Upside)
              ========================================== */}
          <form
            onSubmit={handleSearchSubmit}
            className="glass-panel-charcoal rounded-2xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-4 gap-4 items-center shadow-2xl relative z-50"
          >
            {/* Input 1: LOCATION */}
            <div className="relative flex items-center gap-3 px-4 py-3.5 rounded-xl bg-black/80 border border-white/10 focus-within:border-[#C5A059] transition-colors">
              <MapPin className="w-5 h-5 text-[#C5A059] shrink-0" />
              <div className="flex flex-col w-full min-w-0">
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#C5A059] font-bold">LOCATION</span>
                <input
                  type="text"
                  placeholder="Type a city or ZIP code"
                  value={searchLocation}
                  autoComplete="off"
                  onFocus={() => setLocationFocused(true)}
                  onBlur={() => window.setTimeout(() => setLocationFocused(false), 140)}
                  onChange={(e) => { setSearchLocation(e.target.value); setLocationFocused(true); setActiveLocationIndex(0); }}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' && filteredLocations.length) { e.preventDefault(); setActiveLocationIndex((i) => Math.min(i + 1, filteredLocations.length - 1)); }
                    if (e.key === 'ArrowUp' && filteredLocations.length) { e.preventDefault(); setActiveLocationIndex((i) => Math.max(i - 1, 0)); }
                    if (e.key === 'Enter' && locationFocused && filteredLocations.length) { e.preventDefault(); selectLocation(filteredLocations[activeLocationIndex]); }
                    if (e.key === 'Escape') setLocationFocused(false);
                  }}
                  className="bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none w-full font-medium"
                />
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
              {locationFocused && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-[100] max-h-64 overflow-y-auto rounded-xl border border-white/15 bg-[#101B2A] shadow-2xl shadow-black/50">
                  {filteredLocations.length ? filteredLocations.map((option, index) => (
                    <button
                      key={option.kind + option.label}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => selectLocation(option)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left border-b border-white/5 last:border-0 hover:bg-[#263B59] transition-colors ${index === activeLocationIndex ? 'bg-[#263B59]' : ''}`}
                    >
                      <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-slate-200 text-xs font-bold">{option.kind === 'ZIP' ? '#' : <MapPin className="w-4 h-4" />}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-white">{option.label}</span>
                        <span className="block text-[11px] text-slate-400">{option.kind === 'ZIP' ? (option.city ? `${option.city}, PA` : 'Pennsylvania') : 'Pennsylvania'} · {option.count} {option.count === 1 ? 'home' : 'homes'}</span>
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-slate-500">{option.kind}</span>
                    </button>
                  )) : <div className="px-4 py-4 text-xs text-slate-400">No matching cities or ZIP codes found.</div>}
                </div>
              )}
            </div>

            {/* Input 2: PROPERTY TYPE */}
            <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-black/80 border border-white/10 focus-within:border-[#C5A059] transition-colors">
              <HomeIcon className="w-5 h-5 text-[#C5A059] shrink-0" />
              <div className="flex flex-col w-full min-w-0">
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#C5A059] font-bold">
                  PROPERTY TYPE
                </span>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="bg-transparent text-xs text-white focus:outline-none w-full font-medium cursor-pointer"
                >
                  <option value="Townhome" className="bg-black text-white">Townhome</option>
                  <option value="Single Family" className="bg-black text-white">Single Family</option>
                  <option value="Apartment" className="bg-black text-white">Luxury Suite</option>
                  <option value="All" className="bg-black text-white">All Types</option>
                </select>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
            </div>

            {/* Input 3: BUDGET */}
            <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-black/80 border border-white/10 focus-within:border-[#C5A059] transition-colors">
              <Wallet className="w-5 h-5 text-[#C5A059] shrink-0" />
              <div className="flex flex-col w-full min-w-0">
                <span className="text-[9px] font-mono uppercase tracking-widest text-[#C5A059] font-bold">
                  BUDGET
                </span>
                <select
                  value={selectedBudget}
                  onChange={(e) => setSelectedBudget(e.target.value)}
                  className="bg-transparent text-xs text-white focus:outline-none w-full font-medium cursor-pointer"
                >
                  <option value="" className="bg-black text-white">Select Budget</option>
                  <option value="2500" className="bg-black text-white">$2,000 - $3,000 / mo</option>
                  <option value="3500" className="bg-black text-white">$3,000 - $4,000 / mo</option>
                  <option value="5000" className="bg-black text-white">$4,000+ / mo</option>
                </select>
              </div>
              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
            </div>

            {/* Input 4: SEARCH BUTTON */}
            <button
              type="submit"
              className="w-full h-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#B38F40] hover:from-[#E6C048] hover:to-[#D4AF37] text-black font-bold text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <Search className="w-4 h-4" />
              SEARCH
            </button>
          </form>

          {/* Stats Bar Component */}
          <StatsBar stats={stats} />
        </div>
      </section>

      {/* ==========================================
          3. FEATURED AVAILABLE LISTINGS
          ========================================== */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-semibold">
              EXCLUSIVE PORTFOLIO
            </div>
            <h2 className="text-3xl font-bold font-serif-luxury text-white mt-1">
              Featured Available Rentals
            </h2>
          </div>

          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#C5A059] hover:text-white transition-colors uppercase tracking-wider"
          >
            See All Portfolio Listings
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingAvailable ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 bg-[#121A24]/90 rounded-xl animate-pulse border border-white/5"></div>
            ))}
          </div>
        ) : availableListings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableListings.slice(0, 3).map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={(p) => setSelectedProperty(p)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#0F1722]/80 backdrop-blur-md rounded-2xl p-8 text-center border border-white/10 space-y-3">
            <h3 className="text-lg font-bold font-serif-luxury text-white">No Open Units Right Now</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Our luxury townhomes lease rapidly. Submit a consultation request below to receive priority access when an upcoming unit becomes available.
            </p>
          </div>
        )}
      </section>

      {/* ==========================================
          4. WHY CHOOSE IRENTURENT (LUXURY PILLARS)
          ========================================== */}
      <section id="about" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pt-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-semibold">
            THE IRENTURENT DIFFERENCE
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif-luxury text-white">
            Why Comparison Renters Choose Us
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Direct landlord operations across Pennsylvania & Florida ensure white-glove service, luxury build quality, and transparent leasing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 1 */}
          <div className="bg-[#0F1722]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#C5A059]/40 transition-all space-y-3 shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-serif-luxury text-white">
              Prime Suburb Locations
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Curated locations across Pennsylvania & Florida with direct access to top employment hubs, dining, and transit corridors.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-[#0F1722]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#C5A059]/40 transition-all space-y-3 shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-serif-luxury text-white">
              Direct Landlord Service
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              No middleman agencies or call centers. You deal directly with our dedicated property management leadership.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-[#0F1722]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#C5A059]/40 transition-all space-y-3 shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-serif-luxury text-white">
              Luxury Build Standards
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              High-end finishes, gourmet kitchens, modern open layouts, attached garages, and energy-efficient climate control.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="bg-[#0F1722]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-[#C5A059]/40 transition-all space-y-3 shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-center text-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-colors">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-serif-luxury text-white">
              24/7 Dedicated Support
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              On-demand local maintenance teams ensure rapid turnaround for any request or emergency inquiry.
            </p>
          </div>
        </div>
      </section>

      {/* ==========================================
          5. SERVICE AREA INTERACTIVE MAP
          ========================================== */}
      <section id="investments" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-semibold">
            KEY SUBURB CORRIDORS
          </div>
          <h2 className="text-3xl font-bold font-serif-luxury text-white">
            Our Service Communities
          </h2>
          <p className="text-sm text-slate-400">
            Explore active rental corridors and investment areas across Pennsylvania & Florida.
          </p>
        </div>

        <ServiceAreaMap
          variant="full"
          activeCity={activeMapCity}
          onSelectCity={(city) => setActiveMapCity(city)}
        />
      </section>

      {/* ==========================================
          6. BOOK CONSULTATION / CONTACT INQUIRY FORM
          ========================================== */}
      <section id="contact" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-[#0F1722]/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 border border-[#C5A059]/30 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="border-b border-white/10 pb-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-semibold">
              BOOK A CONSULTATION
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif-luxury text-white mt-1">
              Inquire About Rentals & Investments
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Connect directly with our senior property managers for available units, upcoming developments, or private tours.
            </p>
          </div>

          {formSubmitted ? (
            <div className="bg-[#C5A059]/15 border border-[#C5A059]/40 p-8 rounded-2xl text-center space-y-3 animate-fadeIn">
              <CheckCircle2 className="w-12 h-12 text-[#C5A059] mx-auto" />
              <h3 className="text-xl font-bold font-serif-luxury text-white">Consultation Requested!</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Thank you for contacting IRENTURENT Premium Real Estate. Our leasing advisor will review your preferences and contact you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">FULL NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090D12] border border-white/15 text-white placeholder-slate-500 focus:border-[#C5A059] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090D12] border border-white/15 text-white placeholder-slate-500 focus:border-[#C5A059] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">PREFERRED REGION</label>
                  <select
                    value={formData.preferredTown}
                    onChange={(e) => setFormData({ ...formData, preferredTown: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090D12] border border-white/15 text-white focus:border-[#C5A059] focus:outline-none transition-colors"
                  >
                    <option value="Pennsylvania">Pennsylvania Suburbs</option>
                    <option value="Florida">Florida Coast / Suburbs</option>
                    <option value="Pottstown">Pottstown, PA</option>
                    <option value="Phoenixville">Phoenixville, PA</option>
                    <option value="Bridgeport">Bridgeport, PA</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-slate-300">DESIRED MOVE-IN DATE</label>
                  <input
                    type="date"
                    value={formData.moveInDate}
                    onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#090D12] border border-white/15 text-white focus:border-[#C5A059] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-slate-300">SPECIFIC INQUIRY OR COMMENTS</label>
                <textarea
                  rows="3"
                  placeholder="Mention your preferred bedroom count, lease term, or consultation topics..."
                  value={formData.comments}
                  onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#090D12] border border-white/15 text-white placeholder-slate-500 focus:border-[#C5A059] focus:outline-none transition-colors"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#B38F40] hover:from-[#E6C048] hover:to-[#D4AF37] text-black font-bold font-mono text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl"
              >
                <Send className="w-4 h-4" />
                SUBMIT CONSULTATION REQUEST
              </button>
            </form>
          )}
        </div>
      </section>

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

