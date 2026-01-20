
import React from 'react';

interface SidebarProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  categories: string[];
}

const Sidebar: React.FC<SidebarProps> = ({ activeCategory, setActiveCategory, categories }) => {
  return (
    <aside className="w-64 bg-emerald-900 text-emerald-50 h-screen sticky top-0 p-6 flex flex-col gap-8 shadow-2xl">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">LinkForest</h1>
      </div>

      <nav className="flex-1">
        <p className="text-xs font-semibold text-emerald-400 uppercase tracking-widest mb-4">Ecosystem</p>
        <ul className="space-y-2">
          <li>
            <button 
              onClick={() => setActiveCategory('all')}
              className={`w-full text-left px-4 py-2 rounded-md transition-colors ${activeCategory === 'all' ? 'bg-emerald-800 text-white shadow-inner' : 'hover:bg-emerald-800/50'}`}
            >
              All Habitats
            </button>
          </li>
          {categories.map(cat => (
            <li key={cat}>
              <button 
                onClick={() => setActiveCategory(cat)}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors capitalize ${activeCategory === cat ? 'bg-emerald-800 text-white shadow-inner' : 'hover:bg-emerald-800/50'}`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="pt-6 border-t border-emerald-800">
        <p className="text-xs text-emerald-400/60 text-center italic">"Grow your digital presence naturally."</p>
      </div>
    </aside>
  );
};

export default Sidebar;
