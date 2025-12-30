import React from 'react';
import { ASPIRATIONS } from '../constants';

const Aspirations: React.FC = () => {
  return (
    <section id="aspirations" className="py-24 bg-theme-bg transition-colors duration-500 overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Aspirations & Long-Term Vision</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          <p className="opacity-60 text-lg font-light">My journey toward becoming a leading voice in political analysis.</p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-theme-text/10 hidden md:block"></div>

          <div className="space-y-16">
            {ASPIRATIONS.map((asp, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row items-center gap-8 ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                <div className="md:w-1/2 text-center md:text-left px-4">
                  <div className={`inline-block px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 ${
                    idx === 0 ? 'bg-accent/10 text-accent border border-accent/20' : idx === 1 ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 'bg-purple-500/10 text-purple-500 border border-purple-500/20'
                  }`}>
                    {asp.period}
                  </div>
                  <h3 className="text-3xl font-bold mb-6 font-serif">{asp.title}</h3>
                  <ul className="space-y-4 opacity-70">
                    {asp.goals.map((goal, gidx) => (
                      <li key={gidx} className="flex items-start justify-center md:justify-start gap-4">
                        <span className="text-accent mt-1.5 text-lg">•</span>
                        <span className="text-lg leading-relaxed font-light">{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="relative z-10 w-16 h-16 bg-accent rounded-full border-4 border-theme-bg flex items-center justify-center font-black text-white shadow-2xl shadow-accent/40 text-lg">
                  {idx + 1}
                </div>
                
                <div className="md:w-1/2 flex justify-center">
                  <div className="w-56 h-56 rounded-[3rem] border border-theme-text/5 flex items-center justify-center bg-theme-text/5 shadow-inner transition-transform hover:scale-105 duration-500">
                    <span className="text-6xl grayscale hover:grayscale-0 transition-all">
                      {idx === 0 ? '🎓' : idx === 1 ? '🏢' : '🌍'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aspirations;