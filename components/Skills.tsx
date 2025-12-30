import React, { useState } from 'react';
import { SKILLS } from '../constants';
import DataViz3D from './DataViz';

const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState('analytical');

  return (
    <section className="py-24 bg-theme-bg transition-colors duration-500 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16 text-center lg:text-left">
          <div className="lg:w-2/3">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Analytical Capabilities</h2>
            <div className="w-20 h-1 bg-accent mb-6 mx-auto lg:mx-0"></div>
            <p className="opacity-70 max-w-2xl text-lg leading-relaxed font-light">
              A specialized toolkit built for decoding complex political systems and influencing public discourse through rigorous evidence. My methodology combines traditional theory with modern data interpretation.
            </p>
          </div>
          <div className="lg:w-1/3 flex justify-center">
            {/* 3D Visualization representing data interpretation */}
            <div className="relative w-full max-w-[300px]">
               <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl"></div>
               <DataViz3D />
               <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                 <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-bold bg-theme-bg px-4 py-1 border border-accent/20 rounded-full">
                   Live Data Synthesis
                 </span>
               </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-12 gap-2 overflow-x-auto pb-4 no-scrollbar">
          {Object.keys(SKILLS).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${
                activeTab === cat 
                ? 'bg-accent text-white shadow-lg shadow-accent/20 border-accent' 
                : 'bg-theme-text/5 text-theme-text/50 hover:bg-theme-text/10 border-theme-text/10'
              }`}
            >
              {cat} Skills
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILLS[activeTab].map((skill, idx) => (
            <div 
              key={idx}
              className="glass-card p-8 rounded-3xl border border-theme-text/5 hover:border-accent/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 opacity-[0.03] text-8xl font-serif rotate-12 group-hover:rotate-0 transition-all duration-500">
                {skill.icon}
              </div>
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300 relative z-10">
                {skill.icon}
              </div>
              <h3 className="text-lg font-bold mb-3 relative z-10 font-serif">{skill.name}</h3>
              <p className="opacity-60 leading-relaxed text-sm relative z-10">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default Skills;