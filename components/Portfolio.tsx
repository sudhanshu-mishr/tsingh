import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { ProjectCategory } from '../types';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');
  const [selectedItem, setSelectedItem] = useState<typeof PORTFOLIO_ITEMS[0] | null>(null);

  const filteredItems = filter === 'All' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === filter);

  const categories = ['All', ...Object.values(ProjectCategory)];

  return (
    <section id="portfolio" className="py-24 bg-theme-bg transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Research & Analysis</h2>
            <p className="opacity-60 max-w-md text-lg font-light">Selected academic papers, policy briefs, and political commentary exploring global governance.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-5 py-2 text-[10px] font-bold rounded-full border uppercase transition-all ${
                  filter === cat 
                  ? 'border-accent bg-accent text-white' 
                  : 'border-theme-text/10 hover:border-accent/40 text-theme-text/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="glass-card group cursor-pointer border border-theme-text/5 hover:border-accent/20 hover:scale-[1.02] hover:shadow-2xl transition-all duration-500 flex flex-col h-full overflow-hidden rounded-3xl"
            >
              <div className="p-8 flex-grow">
                <div className="flex justify-between items-start mb-6">
                  <span className="px-3 py-1 bg-theme-text/5 text-[9px] uppercase font-black text-theme-text/40 tracking-widest rounded-full">
                    {item.category}
                  </span>
                  <svg className="w-5 h-5 opacity-20 group-hover:text-accent group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-4 leading-tight group-hover:text-accent transition-colors duration-300 font-serif">
                  {item.title}
                </h3>
                <p className="opacity-60 text-sm leading-relaxed mb-6 line-clamp-3 font-light">
                  {item.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className="text-[10px] opacity-40 font-bold uppercase tracking-wider">#{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simple Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-theme-bg/95 backdrop-blur-md" onClick={() => setSelectedItem(null)}></div>
            <div className="relative glass-card max-w-2xl w-full p-8 md:p-12 rounded-[3rem] border border-theme-text/10 animate-[fadeIn_0.3s_ease-out] shadow-2xl">
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-8 right-8 text-theme-text/50 hover:text-accent transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span className="text-accent text-xs font-black uppercase mb-4 block tracking-[0.3em]">{selectedItem.category}</span>
              <h3 className="text-3xl font-bold mb-6 font-serif leading-tight">{selectedItem.title}</h3>
              <div className="opacity-80 leading-relaxed space-y-4 mb-10 text-lg font-light">
                <p>{selectedItem.summary}</p>
                {selectedItem.fullContent && (
                  <p className="opacity-70 border-l-2 border-accent pl-6 italic">
                    {selectedItem.fullContent}
                  </p>
                )}
                <p>This project involved extensive data collection from regional election commissions and comparative analysis of demographic shifts. The findings highlighted a significant shift in political alignment among urban youth cohorts...</p>
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-theme-text/5">
                <div className="flex flex-wrap gap-4">
                  {selectedItem.tags.map(tag => (
                    <span key={tag} className="text-xs font-bold text-accent uppercase tracking-wider">#{tag}</span>
                  ))}
                </div>
                <button className="px-8 py-4 bg-theme-text text-theme-bg text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white transition-all rounded-full">
                  Read Full Paper
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;