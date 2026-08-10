import React, { useState } from 'react';
import { MapPin, Navigation, ArrowRight } from 'lucide-react';

// The 5 key town clusters in Montgomery/Chester County PA
export const SERVICE_TOWNS = [
  {
    id: 'pottstown',
    name: 'Pottstown',
    county: 'Montgomery County',
    x: 140,
    y: 70,
    propertiesCount: 20,
    commuteKOP: '35 mins via US-422',
    highlight: 'New-construction townhome hubs along the Schuylkill River corridor.',
  },
  {
    id: 'spring-city',
    name: 'Spring City',
    county: 'Chester County',
    x: 270,
    y: 110,
    propertiesCount: 11,
    commuteKOP: '25 mins via PA-723 / US-422',
    highlight: 'Scenic Chester County riverside living near Peony Lane & Pecan Rd developments.',
  },
  {
    id: 'phoenixville',
    name: 'Phoenixville',
    county: 'Chester County',
    x: 390,
    y: 160,
    propertiesCount: 12,
    commuteKOP: '18 mins via PA-23',
    highlight: 'Vibrant dining & cultural corridor; Platinum Dr & Skylar Ct communities.',
  },
  {
    id: 'bridgeport',
    name: 'Bridgeport',
    county: 'Montgomery County',
    x: 490,
    y: 220,
    propertiesCount: 19,
    commuteKOP: '8 mins to King of Prussia / Norristown Transit',
    highlight: 'Prime commuter location on Front St & Continental Way near KOP employment hubs.',
  },
  {
    id: 'coatesville-downingtown',
    name: 'Coatesville / Downingtown',
    county: 'Chester County',
    x: 180,
    y: 260,
    propertiesCount: 3,
    commuteKOP: '40 mins via US-30 Bypass',
    highlight: 'Spacious 2023-2025 modern builds with easy Septa/Amtrak rail access.',
  },
];

export default function ServiceAreaMap({ variant = 'full', activeCity, onSelectCity }) {
  const [hoveredTown, setHoveredTown] = useState(null);

  // Compact Abstract Icon Motif version
  if (variant === 'compact') {
    return (
      <svg className="w-6 h-6 inline-block text-[#A13D2C]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 30 L45 45 L70 60 L85 80 M20 30 L35 75 M45 45 L35 75" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 2"/>
        <circle cx="20" cy="30" r="9" fill="#2C3A42" stroke="#F1EFE8" strokeWidth="3" />
        <circle cx="45" cy="45" r="9" fill="#2C3A42" stroke="#F1EFE8" strokeWidth="3" />
        <circle cx="70" cy="60" r="9" fill="#2C3A42" stroke="#F1EFE8" strokeWidth="3" />
        <circle cx="85" cy="80" r="9" fill="#A13D2C" stroke="#F1EFE8" strokeWidth="3" />
        <circle cx="35" cy="75" r="9" fill="#6E8566" stroke="#F1EFE8" strokeWidth="3" />
      </svg>
    );
  }

  const selectedOrHovered = hoveredTown || SERVICE_TOWNS.find((t) => t.name === activeCity) || SERVICE_TOWNS[2];

  return (
    <div className="bg-[#2C3A42] text-[#F1EFE8] rounded-2xl p-6 md:p-10 shadow-xl overflow-hidden border border-stone-700 relative">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="map-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#F1EFE8" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#map-grid)" />
        </svg>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Side Info Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#A13D2C]/20 border border-[#A13D2C]/40 text-[#A13D2C] text-xs font-mono font-medium">
            <Navigation className="w-3.5 h-3.5" />
            Greater Philadelphia Suburb Cluster
          </div>

          <div>
            <h3 className="text-3xl font-bold font-display text-white tracking-tight">
              5 Key Towns. One Portfolio.
            </h3>
            <p className="text-stone-300 text-sm mt-2 leading-relaxed">
              We exclusively operate new-construction townhome communities (2020–2026 builds) along the Schuylkill & Brandywine corridors, strategically situated for Philadelphia & King of Prussia commuters.
            </p>
          </div>

          {/* Active Town Info Box */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/15 space-y-3 transition-all">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-stone-300 uppercase tracking-wider">
                {selectedOrHovered.county}
              </span>
              <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-[#A13D2C] text-white">
                {selectedOrHovered.propertiesCount} Managed Properties
              </span>
            </div>

            <h4 className="text-xl font-bold font-display text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#A13D2C]" />
              {selectedOrHovered.name}
            </h4>

            <p className="text-xs text-stone-200 leading-relaxed">
              {selectedOrHovered.highlight}
            </p>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-mono text-stone-300">
              <span>Commute to KOP:</span>
              <strong className="text-white">{selectedOrHovered.commuteKOP}</strong>
            </div>
          </div>

          {/* Town Chip Selector Buttons */}
          <div className="flex flex-wrap gap-2 pt-2">
            {SERVICE_TOWNS.map((town) => {
              const isSelected = activeCity === town.name || selectedOrHovered.id === town.id;
              return (
                <button
                  key={town.id}
                  onClick={() => onSelectCity && onSelectCity(town.name)}
                  onMouseEnter={() => setHoveredTown(town)}
                  onMouseLeave={() => setHoveredTown(null)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-[#A13D2C] text-white border-[#A13D2C] shadow'
                      : 'bg-white/5 text-stone-300 border-white/10 hover:bg-white/15'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-[#6E8566]'}`}></span>
                  {town.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side Connected Dot Map Visual */}
        <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[380px] bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 flex items-center justify-center">
          <svg className="w-full h-auto max-w-[580px] aspect-[16/10]" viewBox="0 0 600 340" fill="none">
            <defs>
              {/* Glow Effect Filter */}
              <filter id="node-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Region Connective Corridor Line */}
            <path
              d="M 140 70 L 270 110 L 390 160 L 490 220 M 140 70 L 180 260 L 270 110"
              stroke="#6E8566"
              strokeWidth="3"
              strokeDasharray="6 6"
              opacity="0.6"
            />

            {/* Expressway / Transit Indicator Lines */}
            <path
              d="M 490 220 L 560 250"
              stroke="#A13D2C"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <text x="545" y="275" fill="#F1EFE8" fontSize="11" fontFamily="IBM Plex Mono" opacity="0.8">
              → King of Prussia / Phila
            </text>

            {/* Inter-town Connection Nodes */}
            {SERVICE_TOWNS.map((town) => {
              const isActive = selectedOrHovered.id === town.id;
              return (
                <g
                  key={town.id}
                  className="cursor-pointer transition-all duration-300"
                  onClick={() => onSelectCity && onSelectCity(town.name)}
                  onMouseEnter={() => setHoveredTown(town)}
                  onMouseLeave={() => setHoveredTown(null)}
                >
                  {/* Outer Pulsing Aura when Active */}
                  {isActive && (
                    <circle
                      cx={town.x}
                      cy={town.y}
                      r="22"
                      fill="#A13D2C"
                      opacity="0.25"
                      className="animate-ping"
                    />
                  )}

                  {/* Outer Ring */}
                  <circle
                    cx={town.x}
                    cy={town.y}
                    r={isActive ? "14" : "10"}
                    fill={isActive ? "#A13D2C" : "#2C3A42"}
                    stroke={isActive ? "#F1EFE8" : "#6E8566"}
                    strokeWidth="3"
                    filter={isActive ? "url(#node-glow)" : undefined}
                  />

                  {/* Center Dot */}
                  <circle
                    cx={town.x}
                    cy={town.y}
                    r="4"
                    fill="#F1EFE8"
                  />

                  {/* Town Name & Property Count Label */}
                  <g transform={`translate(${town.x}, ${town.y + (town.y > 200 ? -22 : 26)})`}>
                    <rect
                      x="-55"
                      y="-12"
                      width="110"
                      height="24"
                      rx="6"
                      fill={isActive ? "#A13D2C" : "#1E282E"}
                      stroke={isActive ? "#F1EFE8" : "#2C3A42"}
                      strokeWidth="1"
                      opacity="0.9"
                    />
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fill="#F1EFE8"
                      fontSize="11"
                      fontFamily="IBM Plex Mono"
                      fontWeight={isActive ? "600" : "400"}
                    >
                      {town.name}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
