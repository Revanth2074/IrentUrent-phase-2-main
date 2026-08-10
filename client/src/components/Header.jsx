import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import logoImage from '../assets/logo.jpg';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isRentals = location.pathname === '/properties';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-[95px] backdrop-blur-md transition-all duration-300 ${
      isRentals
        ? 'bg-white/95 border-b border-gray-200 shadow-md'
        : 'bg-black/95 border-b border-[#C5A059]/30 shadow-2xl'
    }`}>
      <div className="w-full pl-0 pr-4 sm:pr-6 lg:pr-8 h-full flex items-center justify-between">
        {/* Full brand logo image — hidden on Rentals page */}
        <Link to="/" className="flex items-center gap-1 focus-visible:outline-none group">
          {!isRentals && (
            <img
              src={logoImage}
              alt="IRENTURENT logo"
              style={{ height: '75px', width: 'auto', objectFit: 'contain' }}
              className="transition-transform duration-300 group-hover:scale-105"
            />
          )}
          <span className={`text-xl sm:text-2xl font-bold uppercase select-none pl-4 ${
            isRentals ? 'text-black' : 'text-[#C5A059]'
          }`} style={{fontFamily: 'Georgia, serif', letterSpacing: '0.18em'}}>
            IRENTURENT
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-xs font-semibold tracking-[0.15em] uppercase">
          <Link
            to="/"
            className={`transition-all duration-200 py-1 hover:text-[#C5A059] ${isActive('/') ? 'nav-link-active' : isRentals ? 'text-black' : 'text-slate-300'
              }`}
          >
            HOME
          </Link>
          <Link
            to="/properties"
            className={`transition-all duration-200 py-1 hover:text-[#C5A059] ${isActive('/properties') ? 'nav-link-active' : isRentals ? 'text-black' : 'text-slate-300'
              }`}
          >
            RENTALS
          </Link>
          <a
            href="#investments"
            className={`${isRentals ? 'text-black' : 'text-slate-300'} hover:text-[#C5A059] transition-all duration-200 py-1 hover:translate-y-[-1px]`}
          >
            INVESTMENTS
          </a>
          <a
            href="#about"
            className={`${isRentals ? 'text-black' : 'text-slate-300'} hover:text-[#C5A059] transition-all duration-200 py-1 hover:translate-y-[-1px]`}
          >
            ABOUT
          </a>
          <a
            href="#events"
            className={`${isRentals ? 'text-black' : 'text-slate-300'} hover:text-[#C5A059] transition-all duration-200 py-1 hover:translate-y-[-1px]`}
          >
            EVENTS
          </a>
          <a
            href="#contact"
            className={`${isRentals ? 'text-black' : 'text-slate-300'} hover:text-[#C5A059] transition-all duration-200 py-1 hover:translate-y-[-1px]`}
          >
            CONTACT
          </a>
        </nav>

        {/* Action Button: BOOK CONSULTATION */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="#contact"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded border text-xs font-mono font-semibold tracking-wider uppercase transition-all duration-300 shadow-md hover:shadow-lg focus-visible:outline-none ${
              isRentals
                ? 'border-black/30 text-black hover:bg-black hover:text-white'
                : 'border-[#C5A059]/70 hover:bg-[#C5A059] text-[#C5A059] hover:text-black'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            BOOK CONSULTATION
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden p-2 rounded border ${
            isRentals
              ? 'text-black hover:text-[#C5A059] bg-black/5 border-gray-200'
              : 'text-slate-300 hover:text-white bg-white/5 border-white/10'
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className={`md:hidden px-6 py-6 space-y-4 ${
          isRentals
            ? 'bg-white border-t border-gray-200 shadow-lg'
            : 'bg-black border-t border-[#C5A059]/30 shadow-2xl'
        }`}>
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold tracking-wider uppercase py-2 border-b ${
              isRentals ? 'text-[#C5A059] border-gray-200' : 'text-[#C5A059] border-white/10'
            }`}
          >
            HOME
          </Link>
          <Link
            to="/properties"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold tracking-wider uppercase py-2 border-b ${
              isRentals ? 'text-black hover:text-[#C5A059] border-gray-200' : 'text-slate-200 hover:text-[#C5A059] border-white/10'
            }`}
          >
            PROPERTIES
          </Link>
          <a
            href="#investments"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold tracking-wider uppercase py-1.5 ${isRentals ? 'text-black' : 'text-slate-300'}`}
          >
            INVESTMENTS
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold tracking-wider uppercase py-1.5 ${isRentals ? 'text-black' : 'text-slate-300'}`}
          >
            ABOUT
          </a>
          <a
            href="#events"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold tracking-wider uppercase py-1.5 ${isRentals ? 'text-black' : 'text-slate-300'}`}
          >
            EVENTS
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold tracking-wider uppercase py-1.5 ${isRentals ? 'text-black' : 'text-slate-300'}`}
          >
            CONTACT
          </a>
          <div className="pt-3">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full text-center inline-flex justify-center items-center gap-2 px-4 py-3 rounded border text-xs font-mono font-semibold tracking-widest uppercase transition-all ${
                isRentals
                  ? 'border-black/30 text-black hover:bg-black hover:text-white'
                  : 'border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-black'
              }`}
            >
              <Calendar className="w-4 h-4" />
              BOOK CONSULTATION
            </a>
          </div>
        </div>
      )}
    </header>
  );
}


