import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin } from 'lucide-react';
import logoImage from '../assets/logo-transparent.png';
import { SERVICE_TOWNS } from './ServiceAreaMap';

export default function Footer() {
  return (
    <footer className="bg-black text-slate-300 border-t border-white/10 relative z-20">
      {/* Upper Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Brand & Portfolio Summary */}
        <div className="md:col-span-4 space-y-4">
          <Link to="/" className="flex items-center gap-3.5 focus-visible:outline-none group">
            <img src={logoImage} alt="IRENTURENT Emblem" className="h-16 sm:h-20 w-auto object-contain shrink-0 mix-blend-lighten" />
          </Link>

          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Independent luxury residential portfolio operator serving prime markets across Pennsylvania & Florida. Modern, high-spec townhomes with direct landlord communication and white-glove service.
          </p>

          <div className="pt-2 text-[11px] font-mono text-[#C5A059]">
            Pennsylvania Suburbs & Florida Prime Corridors
          </div>
        </div>

        {/* Quick Navigation Links */}
        <div className="md:col-span-2 space-y-3">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
            NAVIGATION
          </h4>
          <ul className="space-y-2 text-xs font-medium text-slate-300">
            <li>
              <Link to="/" className="hover:text-[#C5A059] transition-colors">
                Home Overview
              </Link>
            </li>
            <li>
              <Link to="/properties" className="hover:text-[#C5A059] transition-colors">
                Available Rentals
              </Link>
            </li>
            <li>
              <a href="#about" className="hover:text-[#C5A059] transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#investments" className="hover:text-[#C5A059] transition-colors">
                Investments
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-[#C5A059] transition-colors">
                Book Consultation
              </a>
            </li>
          </ul>
        </div>

        {/* Service Towns Links */}
        <div className="md:col-span-3 space-y-3">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C5A059]">
            SERVICE REGIONS
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-400 font-mono">
            {SERVICE_TOWNS.map((town) => (
              <li key={town.id} className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[#C5A059]" />
                <span>{town.name} ({town.county.split(' ')[0]})</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Compliance & Fair Housing Section */}
        <div className="md:col-span-3 space-y-3 bg-[#0F1722]/60 p-5 rounded-2xl border border-white/10">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-white">
            <svg className="w-5 h-5 text-[#C5A059] shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3L2 12h3v8h14v-8h3L12 3zm0 4.5l5 4.5v6H7v-6l5-4.5z" />
              <path d="M9 13h6v2H9z" />
            </svg>
            Equal Housing Opportunity
          </div>

          <p className="text-[11px] text-slate-400 leading-snug">
            We strictly enforce Equal Housing Opportunity laws. All properties are offered without regard to race, color, religion, sex, handicap, familial status, or national origin.
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} IRENTURENT Premium Real Estate LLC. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              Fair Housing Compliant
            </span>
            <span>•</span>
            <span className="text-slate-400">
              Pennsylvania & Florida Operations
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

