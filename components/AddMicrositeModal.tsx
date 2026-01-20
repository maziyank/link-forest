
import React, { useState } from 'react';
import { categorizeAndExtractLinks } from '../services/geminiService';
import { Microsite, LinkItem } from '../types';

interface AddMicrositeModalProps {
  onAdd: (microsite: Microsite) => void;
  onClose: () => void;
}

const AddMicrositeModal: React.FC<AddMicrositeModalProps> = ({ onAdd, onClose }) => {
  const [url, setUrl] = useState('');
  const [rawContent, setRawContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError('');
    try {
      const result = await categorizeAndExtractLinks(url, rawContent);
      
      const newMicrosite: Microsite = {
        id: Math.random().toString(36).substr(2, 9),
        name: result.suggestedName,
        url: url,
        platform: result.platform.toLowerCase() as any,
        lastScraped: new Date().toISOString(),
        links: result.links.map(l => ({
          ...l,
          id: Math.random().toString(36).substr(2, 9)
        })),
        tags: Array.from(new Set(result.links.map(l => l.category)))
      };

      onAdd(newMicrosite);
      onClose();
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the microsite. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-emerald-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-emerald-800 p-6 text-white">
          <h2 className="text-xl font-bold">Plant a New Microsite</h2>
          <p className="text-emerald-100/80 text-sm mt-1">AI will help categorize and organize links from your URL.</p>
        </div>
        
        <form onSubmit={handleScan} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-emerald-900 mb-1">Microsite URL</label>
            <input 
              type="url" 
              required
              placeholder="https://linktr.ee/yourname"
              className="w-full px-4 py-2 rounded-lg border border-emerald-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-emerald-900 mb-1">
              Optional: Paste Page Content
              <span className="text-xs font-normal text-emerald-600 block italic">Help AI identify exact links if URL scanning is restricted</span>
            </label>
            <textarea 
              rows={4}
              placeholder="Paste text or HTML from the page here..."
              className="w-full px-4 py-2 rounded-lg border border-emerald-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none text-sm"
              value={rawContent}
              onChange={(e) => setRawContent(e.target.value)}
            />
          </div>

          {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

          <div className="flex gap-3 pt-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 rounded-lg text-emerald-700 font-semibold hover:bg-emerald-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-[2] bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-bold py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </>
              ) : (
                'Scan & Grow'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMicrositeModal;
