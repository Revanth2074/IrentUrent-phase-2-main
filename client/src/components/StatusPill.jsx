import React from 'react';

export default function StatusPill({ status }) {
  let badgeStyle = 'bg-stone-200 text-stone-700 border-stone-300';
  let dotColor = 'bg-stone-500';
  let label = status || 'Unverified';

  switch (status) {
    case 'Available':
    case 'Listed for Rent':
      badgeStyle = 'bg-[#6E8566]/15 text-[#2C3A42] border-[#6E8566]/40 font-semibold';
      dotColor = 'bg-[#A13D2C] animate-pulse'; // Muted brick red accent for available
      label = status === 'Listed for Rent' ? 'Available' : 'Available Now';
      break;
    case 'Sold':
      badgeStyle = 'bg-[#2C3A42]/10 text-[#2C3A42] border-[#2C3A42]/20';
      dotColor = 'bg-[#2C3A42]';
      break;
    case 'Listing Removed':
      badgeStyle = 'bg-stone-200/70 text-stone-600 border-stone-300/60';
      dotColor = 'bg-stone-400';
      label = 'Off-Market Track Record';
      break;
    case 'Off Market':
      badgeStyle = 'bg-stone-200/80 text-stone-600 border-stone-300';
      dotColor = 'bg-stone-500';
      break;
    case 'Unverified':
      badgeStyle = 'bg-amber-100/80 text-amber-800 border-amber-300/80';
      dotColor = 'bg-amber-500';
      label = 'Details Coming Soon';
      break;
    default:
      break;
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono border ${badgeStyle}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
      {label}
    </span>
  );
}
