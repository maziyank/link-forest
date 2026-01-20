
import React from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin }) => {
  return (
    <div className="min-h-screen bg-emerald-50 selection:bg-emerald-200">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-emerald-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white font-bold">L</div>
          <span className="text-xl font-bold text-emerald-950 tracking-tight">LinkForest</span>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={onLogin} className="text-emerald-900 font-medium hover:text-emerald-600 transition-colors">Login</button>
          <button 
            onClick={onGetStarted}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-300 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-emerald-950 leading-[1.1] mb-6">
            Grow Your Digital <span className="text-emerald-600">Ecosystem</span>
          </h1>
          <p className="text-xl text-emerald-800/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Organize all your Linktree, Bento, and bio-links in one lush garden. 
            AI-powered scraping and categorization for the modern content creator.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-emerald-200/50 transition-all transform hover:-translate-y-1"
            >
              Start Your Forest Now
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white border border-emerald-200 text-emerald-900 text-lg font-bold rounded-2xl hover:bg-emerald-50 transition-all">
              Watch Demo
            </button>
          </div>
          
          <div className="mt-16 flex items-center justify-center gap-8 grayscale opacity-50 overflow-hidden py-4">
            <span className="font-bold text-2xl tracking-tighter">Linktree</span>
            <span className="font-bold text-2xl tracking-tighter">Bento</span>
            <span className="font-bold text-2xl tracking-tighter">Campsite</span>
            <span className="font-bold text-2xl tracking-tighter">Carrd</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-24 px-6 md:px-12 border-y border-emerald-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-emerald-950 mb-4">Why LinkForest?</h2>
            <div className="h-1 w-20 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 rounded-3xl bg-emerald-50/50 hover:bg-emerald-50 transition-colors border border-transparent hover:border-emerald-100">
              <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">AI Scraping</h3>
              <p className="text-emerald-800/70 leading-relaxed">Just paste a URL, and our Gemini-powered engine extracts and organizes every single link automatically.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-emerald-50/50 hover:bg-emerald-50 transition-colors border border-transparent hover:border-emerald-100">
              <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">Smart Categories</h3>
              <p className="text-emerald-800/70 leading-relaxed">No more manual tagging. Your links are sorted into Social, Shop, Portfolio, and more, instantly.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-emerald-50/50 hover:bg-emerald-50 transition-colors border border-transparent hover:border-emerald-100">
              <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-emerald-900 mb-3">One Dashboard</h3>
              <p className="text-emerald-800/70 leading-relaxed">Stop jumping between apps. Manage your entire web presence from a single, unified forest.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 bg-emerald-950 text-emerald-50/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white">
            <div className="w-6 h-6 bg-emerald-500 rounded flex items-center justify-center font-bold text-emerald-950">L</div>
            <span className="font-bold tracking-tight">LinkForest</span>
          </div>
          <p className="text-sm">© 2025 LinkForest Ecosystem. All rights planted.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
