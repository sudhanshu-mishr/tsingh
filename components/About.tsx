import React from 'react';

const About: React.FC = () => {
  const profileImage = "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=2070&auto=format&fit=crop";

  return (
    <section id="about" className="py-32 relative overflow-hidden bg-theme-bg transition-colors duration-500">
      <div className="container mx-auto px-8 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-24 items-start">
          
          <div className="lg:w-1/3 lg:sticky lg:top-32">
            <div className="relative group">
              <div className="absolute -inset-4 bg-accent/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative rounded-[3rem] overflow-hidden border border-theme-border glass-card aspect-[3/4] shadow-2xl">
                <img 
                  src={profileImage} 
                  alt="Trinaabh Singh" 
                  className="w-full h-full object-cover grayscale brightness-90 hover:brightness-100 transition-all duration-700"
                />
              </div>
              <div className="mt-8">
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-2">Subject</p>
                <h3 className="text-3xl font-serif text-theme-text">Trinaabh Singh</h3>
                <p className="text-xs opacity-60 mt-2 leading-relaxed font-light">Dedicated researcher focused on the intersection of institutional policy and voter dynamics.</p>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="max-w-2xl">
              <span className="text-accent font-black text-[10px] uppercase tracking-[0.5em] mb-6 block">Biography</span>
              <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-[1.1] text-theme-text">
                Decoding the <span className="italic text-accent">Substance</span> of Governance.
              </h2>
              
              <div className="space-y-8 text-xl font-light opacity-70 leading-relaxed text-theme-text">
                <p>
                  As a researcher in <span className="text-theme-text font-medium">Political Science</span>, I specialize in identifying the underlying drivers of political behavior and policy success. My work bridges the gap between theoretical frameworks and real-world application.
                </p>
                <p>
                  My commitment to <span className="text-accent italic">objective analysis</span> ensures that every research project is built on a foundation of rigorous data verification and critical cross-examination.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                <div className="p-10 glass-card rounded-[2.5rem]">
                  <span className="text-3xl mb-4 block">⚖️</span>
                  <h4 className="text-lg font-bold mb-2 font-serif text-theme-text">Comparative Law</h4>
                  <p className="text-sm opacity-60 leading-relaxed font-light">Analyzing legal systems across diverse political landscapes to identify efficiency trends.</p>
                </div>
                <div className="p-10 glass-card rounded-[2.5rem]">
                  <span className="text-3xl mb-4 block">📈</span>
                  <h4 className="text-lg font-bold mb-2 font-serif text-theme-text">Voter Analytics</h4>
                  <p className="text-sm opacity-60 leading-relaxed font-light">Utilizing quantitative methods to track and predict shifts in electoral participation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;