
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import MicrositeCard from './components/MicrositeCard';
import LinkList from './components/LinkList';
import AddMicrositeModal from './components/AddMicrositeModal';
import LandingPage from './components/LandingPage';
import AuthModal from './components/AuthModal';
import { Microsite, LinkItem } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [microsites, setMicrosites] = useState<Microsite[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedMicrositeId, setSelectedMicrositeId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [searchTerm, setSearchTerm] = useState('');

  // Persist to local storage
  useEffect(() => {
    const savedData = localStorage.getItem('linkforest_data');
    if (savedData) {
      setMicrosites(JSON.parse(savedData));
    }
    const savedUser = localStorage.getItem('linkforest_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('linkforest_data', JSON.stringify(microsites));
  }, [microsites]);

  const handleLogin = (email: string) => {
    const userData = { email };
    setUser(userData);
    localStorage.setItem('linkforest_user', JSON.stringify(userData));
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('linkforest_user');
    setSelectedMicrositeId(null);
    setActiveCategory('all');
  };

  const categories = useMemo(() => {
    const cats = new Set<string>();
    microsites.forEach(m => m.links.forEach(l => cats.add(l.category.toLowerCase())));
    return Array.from(cats);
  }, [microsites]);

  const allLinks = useMemo(() => {
    return microsites.flatMap(m => m.links);
  }, [microsites]);

  const filteredLinks = useMemo(() => {
    let links = allLinks;
    if (activeCategory !== 'all') {
      links = links.filter(l => l.category.toLowerCase() === activeCategory);
    }
    if (searchTerm) {
      links = links.filter(l => 
        l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        l.url.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return links;
  }, [allLinks, activeCategory, searchTerm]);

  const selectedMicrosite = useMemo(() => {
    return microsites.find(m => m.id === selectedMicrositeId);
  }, [microsites, selectedMicrositeId]);

  const handleAddMicrosite = (m: Microsite) => {
    setMicrosites(prev => [m, ...prev]);
  };

  const handleDeleteMicrosite = (id: string) => {
    if (confirm('Are you sure you want to remove this microsite from your forest?')) {
      setMicrosites(prev => prev.filter(m => m.id !== id));
      if (selectedMicrositeId === id) setSelectedMicrositeId(null);
    }
  };

  // If not logged in, show the landing page
  if (!user) {
    return (
      <>
        <LandingPage 
          onGetStarted={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
          onLogin={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
        />
        {isAuthModalOpen && (
          <AuthModal 
            onLogin={handleLogin} 
            onClose={() => setIsAuthModalOpen(false)} 
            initialMode={authMode}
          />
        )}
      </>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        activeCategory={activeCategory} 
        setActiveCategory={(cat) => {
          setActiveCategory(cat);
          setSelectedMicrositeId(null);
        }} 
        categories={categories}
      />

      <main className="flex-1 p-8 max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-emerald-950 tracking-tight">Digital Forest</h1>
            <p className="text-emerald-700 font-medium flex items-center gap-2">
              Welcome back, <span className="text-emerald-950 font-bold">{user.email.split('@')[0]}</span>
              <span className="w-1 h-1 bg-emerald-300 rounded-full"></span>
              Managing {microsites.length} habitats
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input 
                type="text" 
                placeholder="Search links..."
                className="pl-10 pr-4 py-2 rounded-full border border-emerald-100 bg-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none w-64 shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-6 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center gap-2 active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
              </svg>
              Plant Microsite
            </button>

            <button 
              onClick={handleLogout}
              className="p-2.5 rounded-full border border-emerald-100 bg-white hover:bg-red-50 hover:text-red-500 hover:border-red-100 transition-colors shadow-sm"
              title="Logout"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </header>

        {selectedMicrosite ? (
          <LinkList 
            links={selectedMicrosite.links} 
            title={selectedMicrosite.name} 
            onBack={() => setSelectedMicrositeId(null)} 
          />
        ) : activeCategory !== 'all' || searchTerm ? (
          <LinkList links={filteredLinks} title={searchTerm ? `Search results for "${searchTerm}"` : `Category: ${activeCategory}`} />
        ) : (
          <section>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {microsites.map(m => (
                <MicrositeCard 
                  key={m.id} 
                  microsite={m} 
                  onClick={setSelectedMicrositeId} 
                  onDelete={handleDeleteMicrosite}
                />
              ))}
              
              {microsites.length === 0 && (
                <div 
                  onClick={() => setIsAddModalOpen(true)}
                  className="col-span-full py-20 bg-emerald-50 rounded-3xl border-2 border-dashed border-emerald-200 flex flex-col items-center justify-center cursor-pointer hover:bg-emerald-100/50 transition-colors group"
                >
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-emerald-900">Your forest is empty</h3>
                  <p className="text-emerald-600 mt-2">Start planting microsites to organize your digital life.</p>
                </div>
              )}
            </div>

            {microsites.length > 0 && (
              <div className="mt-16">
                <h2 className="text-xl font-bold text-emerald-950 mb-6 flex items-center gap-2">
                  <span className="w-2 h-6 bg-emerald-500 rounded-full"></span>
                  Recent Seedlings (All Links)
                </h2>
                <LinkList links={allLinks.slice(0, 8)} />
              </div>
            )}
          </section>
        )}
      </main>

      {isAddModalOpen && (
        <AddMicrositeModal 
          onAdd={handleAddMicrosite} 
          onClose={() => setIsAddModalOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
