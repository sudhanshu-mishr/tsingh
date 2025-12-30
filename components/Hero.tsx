import React from 'react';

const Hero: React.FC = () => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const profileImage = "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=2070&auto=format&fit=crop";
  const instagramUrl = "https://www.instagram.com/trinaabh_singh/";

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden">
      <div className="container mx-auto max-w-7xl z-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Side: Editorial Headers */}
          <div className="w-full lg:w-3/5 text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-4 px-5 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Political Science & Governance Analyst
            </div>
            
            <h1 className="heading-xl font-serif text-theme-text mb-8">
              Trinaabh <br />
              <span className="text-accent italic font-normal">Singh</span>
            </h1>
            
            <div className="flex flex-col md:flex-row items-center lg:items-start gap-10 mt-12">
              <div className="max-w-md">
                <p className="text-xl lg:text-3xl font-light leading-snug mb-8 opacity-70">
                  Advancing <span className="text-theme-text font-semibold underline decoration-accent/40 decoration-4 underline-offset-12">Comparative Political Analysis</span> and institutional research for the modern era.
                </p>
                <div className="flex flex-wrap gap-5 justify-center lg:justify-start">
                  <button 
                    onClick={() => handleScroll('portfolio')}
                    className="px-10 py-5 bg-accent hover:bg-[#a01830] text-white rounded-full font-bold text-[11px] uppercase tracking-widest transition-all hover:scale-105 shadow-2xl shadow-accent/25"
                  >
                    Explore Portfolio
                  </button>
                  <a 
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-10 py-5 glass-card rounded-full font-bold text-[11px] uppercase tracking-widest text-theme-text hover:bg-theme-text hover:text-theme-bg transition-all flex items-center gap-2"
                  >
                    Inquire <span className="opacity-50">↗</span>
                  </a>
                </div>
              </div>

              <div className="hidden md:block w-px h-40 bg-theme-text/10 mx-6"></div>

              <div className="hidden md:flex flex-col justify-center space-y-6">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-accent font-black mb-1">Expertise</p>
                  <p className="text-xs font-semibold tracking-tight">Electoral Systems</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-accent font-black mb-1">Focus</p>
                  <p className="text-xs font-semibold tracking-tight">Global Diplomacy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Portrait Section */}
          <div className="w-full lg:w-2/5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative group max-w-sm lg:max-w-md w-full">
              <div className="absolute inset-0 bg-accent/20 rounded-[5rem] blur-[120px] opacity-30 group-hover:opacity-50 transition-all duration-1000"></div>
              
              <div className="relative aspect-[4/5] w-full rounded-[4rem] overflow-hidden border border-theme-text/10 glass-card shadow-2xl">
                <img 
                  src={profileImage} 
                  alt="Trinaabh Singh" 
                  className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-theme-bg/90 via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-12 left-12">
                  <p className="text-5xl font-serif italic text-white dark:text-white light:text-white mb-1 leading-none">01</p>
                  <p className="text-[9px] uppercase tracking-[0.4em] text-white/50 font-black">Primary Research Archive</p>
                </div>
              </div>
              
              {/* Floating Metric Card */}
              <div className="absolute -left-12 top-20 glass-card p-6 rounded-3xl hidden xl:block animate-float shadow-2xl">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-xl">🏛️</div>
                  <div>
                    <p className="text-[9px] font-black uppercase opacity-50 tracking-widest">Institutional Score</p>
                    <p className="text-2xl font-serif font-bold">9.8</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Aesthetic Scroll Prompt */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 opacity-30 hover:opacity-100 transition-all duration-500 cursor-pointer" onClick={() => handleScroll('about')}>
        <div className="h-20 w-[1px] bg-gradient-to-b from-transparent via-accent to-transparent"></div>
        <span className="text-[9px] uppercase tracking-[0.8em] font-black text-theme-text whitespace-nowrap">Access Biography</span>
      </div>
    </section>
  );
};

export default Hero;