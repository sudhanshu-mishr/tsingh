import React from 'react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-theme-bg transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Academic Foundation</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Main Institution Card */}
          <div className="lg:col-span-8">
            <div className="glass-card p-8 md:p-12 rounded-[3rem] border border-theme-text/10 relative overflow-hidden h-full shadow-2xl">
              <div className="absolute top-0 right-0 p-12 opacity-5 text-9xl font-serif">🎓</div>
              <div className="relative z-10">
                <span className="text-accent font-black text-[10px] tracking-[0.4em] uppercase mb-4 block">Current Studies</span>
                <h3 className="text-4xl font-bold mb-3 font-serif leading-tight">Bachelor of Arts in <br/><span className="italic text-accent">Political Science</span></h3>
                <p className="text-xl opacity-70 mb-10 font-light">[Institution Placeholder University]</p>
                
                <div className="grid md:grid-cols-2 gap-10">
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest mb-6 opacity-40 border-b border-theme-text/10 pb-3">Core Coursework</h4>
                    <ul className="space-y-4 opacity-70">
                      <li className="flex gap-4 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span className="font-light">Advanced Political Theory</span>
                      </li>
                      <li className="flex gap-4 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span className="font-light">Comparative Politics</span>
                      </li>
                      <li className="flex gap-4 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span className="font-light">International Security</span>
                      </li>
                      <li className="flex gap-4 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span className="font-light">Public Policy Evaluation</span>
                      </li>
                      <li className="flex gap-4 items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                        <span className="font-light">Quantitative Research</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-sm font-black uppercase tracking-widest mb-6 opacity-40 border-b border-theme-text/10 pb-3">Key Highlights</h4>
                    <div className="space-y-4">
                      <div className="bg-theme-text/5 p-5 rounded-2xl border border-theme-text/5 transition-transform hover:translate-x-2">
                        <p className="text-sm opacity-80 leading-relaxed font-light">Awarded "Outstanding Research Essay" in the 2023 University Policy Forum.</p>
                      </div>
                      <div className="bg-theme-text/5 p-5 rounded-2xl border border-theme-text/5 transition-transform hover:translate-x-2">
                        <p className="text-sm opacity-80 leading-relaxed font-light">Head Delegate at the Regional Model UN (Security Council).</p>
                      </div>
                      <div className="bg-theme-text/5 p-5 rounded-2xl border border-theme-text/5 transition-transform hover:translate-x-2">
                        <p className="text-sm opacity-80 leading-relaxed font-light">Editor-in-Chief of the Departmental Newsletter.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar / Quick Stats */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="glass-card p-8 rounded-[3rem] border border-theme-text/10 shadow-xl">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-8 flex items-center gap-3">
                <span className="text-accent text-xl">📊</span> Metrics
              </h4>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase mb-3 opacity-60">
                    <span>Research Writing</span>
                    <span>95%</span>
                  </div>
                  <div className="h-1.5 w-full bg-theme-text/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[95%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase mb-3 opacity-60">
                    <span>Data Analysis</span>
                    <span>88%</span>
                  </div>
                  <div className="h-1.5 w-full bg-theme-text/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[88%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] font-black uppercase mb-3 opacity-60">
                    <span>Public Speaking</span>
                    <span>92%</span>
                  </div>
                  <div className="h-1.5 w-full bg-theme-text/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[92%]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-[3rem] border border-theme-text/10 flex-grow shadow-xl">
              <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-6 opacity-40">Focus Areas</h4>
              <div className="flex flex-wrap gap-2">
                {['Democratization', 'Governance', 'Security', 'Policy', 'Elections', 'IR', 'Geopolitics'].map(tag => (
                  <span key={tag} className="px-4 py-2 bg-theme-text/5 border border-theme-text/10 rounded-full text-[10px] font-bold text-theme-text/60 uppercase tracking-widest hover:border-accent/40 transition-colors cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;