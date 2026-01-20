
import React from 'react';
import { LinkItem } from '../types';

interface LinkListProps {
  links: LinkItem[];
  title?: string;
  onBack?: () => void;
}

const LinkList: React.FC<LinkListProps> = ({ links, title, onBack }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          {onBack && (
            <button onClick={onBack} className="text-emerald-600 hover:text-emerald-800 text-sm font-medium mb-1 flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Forest
            </button>
          )}
          <h2 className="text-2xl font-bold text-emerald-950">{title || 'All Seedlings'}</h2>
        </div>
      </div>

      {links.length === 0 ? (
        <div className="text-center py-20 bg-emerald-50 rounded-2xl border-2 border-dashed border-emerald-200">
          <p className="text-emerald-600 font-medium">No links found in this area.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map(link => (
            <a 
              key={link.id} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group bg-white p-5 rounded-xl shadow-sm border border-emerald-50 hover:border-emerald-300 hover:shadow-md transition-all block"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-50 px-2 py-0.5 rounded">
                  {link.category}
                </span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-300 group-hover:text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
              <h4 className="font-bold text-emerald-900 group-hover:text-emerald-700 transition-colors truncate">{link.title}</h4>
              {link.description && (
                <p className="text-xs text-emerald-600/70 mt-1 line-clamp-2">{link.description}</p>
              )}
              <div className="mt-4 text-[10px] text-emerald-400 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                {link.url}
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default LinkList;
