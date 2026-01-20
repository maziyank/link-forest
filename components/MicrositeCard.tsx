
import React from 'react';
import { Microsite } from '../types';

interface MicrositeCardProps {
  microsite: Microsite;
  onClick: (id: string) => void;
  onDelete: (id: string) => void;
}

const MicrositeCard: React.FC<MicrositeCardProps> = ({ microsite, onClick, onDelete }) => {
  const getIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'linktree': return '🌳';
      case 'bento': return '🍱';
      case 'campsite': return '⛺';
      default: return '🔗';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-5 border border-emerald-100 group relative">
      <button 
        onClick={() => onDelete(microsite.id)}
        className="absolute top-2 right-2 p-2 text-red-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
        title="Remove habitat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>

      <div className="flex items-start gap-4 mb-4">
        <div className="text-3xl bg-emerald-50 w-12 h-12 flex items-center justify-center rounded-lg">
          {getIcon(microsite.platform)}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg text-emerald-900 leading-tight truncate pr-6">{microsite.name}</h3>
          <p className="text-sm text-emerald-600 truncate">{microsite.url}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {Array.from(new Set(microsite.links.map(l => l.category))).slice(0, 3).map(tag => (
          <span key={tag} className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto">
        <span className="text-xs text-gray-400">
          {microsite.links.length} Links
        </span>
        <button 
          onClick={() => onClick(microsite.id)}
          className="text-emerald-700 hover:text-emerald-900 font-semibold text-sm flex items-center gap-1 group/btn"
        >
          Explore
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MicrositeCard;
