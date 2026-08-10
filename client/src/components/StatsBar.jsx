import React from 'react';
import { Home, MapPin, TrendingUp, Users } from 'lucide-react';

export default function StatsBar({ stats }) {
  const statItems = [
    {
      icon: Home,
      value: stats?.totalProperties ? `${stats.totalProperties}+` : '65+',
      title: 'PROPERTIES',
      subtitle: 'Full Portfolio',
    },
    {
      icon: MapPin,
      value: '2',
      title: 'STATES',
      subtitle: 'PA & Florida',
    },
    {
      icon: TrendingUp,
      value: '98%',
      title: 'OCCUPANCY RATE',
      subtitle: 'Happy Residents',
    },
    {
      icon: Users,
      value: '10+',
      title: 'YEARS EXPERIENCE',
      subtitle: 'Trusted Expertise',
    },
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 py-4">
        {statItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center gap-3.5 p-4 rounded-xl bg-[#0F1722]/80 backdrop-blur-md border border-[#C5A059]/20 hover:border-[#C5A059]/50 transition-all duration-300 shadow-xl group"
            >
              {/* Circular Gold Icon Container */}
              <div className="w-11 h-11 rounded-full bg-[#182230] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] group-hover:scale-110 group-hover:border-[#C5A059] group-hover:bg-[#C5A059] group-hover:text-black transition-all shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold font-serif-luxury text-white tracking-tight leading-none mb-1">
                  {item.value}
                </span>
                <span className="text-[10px] font-mono font-semibold tracking-wider text-[#C5A059] uppercase leading-none">
                  {item.title}
                </span>
                <span className="text-[11px] text-slate-400 font-sans mt-0.5 leading-none">
                  {item.subtitle}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

