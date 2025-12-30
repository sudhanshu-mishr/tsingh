
import React, { useEffect, useState } from 'react';
import ThreeScene from './components/ThreeScene';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Aspirations from './components/Aspirations';
import Education from './components/Education';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import TopCountries from './components/TopCountries';

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  const instagramUrl = "https://www.instagram.com/trinaabh_singh/";

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* 3D Atmosphere Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-60 dark:opacity-60 light:opacity-20 transition-opacity duration-1000">
        <ThreeScene isDark={isDark} />
      </div>

      {/* Modern Navigation */}
      <nav className="fixed top-0 w-full z-50 px-8 py-8 flex justify-between items-center transition-all duration-500">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center font-black text-white text-sm shadow-xl shadow-accent/20">T</div>
          <div className="text-[11px] font-black tracking-[0.4em] uppercase hidden sm:block">
            Trinaabh Singh <span className="text-accent">/</span> Analyst
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="w-12 h-12 flex items-center justify-center rounded-full glass-card hover:border-accent transition-all duration-300"
            aria-label="Toggle Theme"
          >
            {isDark ? '🌙' : '☀️'}
          </button>
          <a 
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 glass-card rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-accent hover:text-white hover:border-accent transition-all shadow-xl"
          >
            Inquire
          </a>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero />
        
        <div className="reveal">
          <About />
        </div>
        
        <div id="skills" className="reveal">
          <Skills />
        </div>
        
        <div id="portfolio" className="reveal">
          <Portfolio />
        </div>

        <div id="education" className="reveal">
          <Education />
        </div>

        <div id="aspirations" className="reveal">
          <Aspirations />
        </div>

        <TopCountries />

        <div className="reveal">
          <Testimonials />
        </div>

        <div className="reveal">
          <Contact />
        </div>
      </main>

      <footer className="relative z-10 py-16 border-t border-white/5 bg-theme-bg/60 backdrop-blur-2xl">
        <div className="container mx-auto px-8 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-[10px] font-black uppercase tracking-[0.5em] opacity-40">
            © 2024 Trinaabh Singh
          </div>
          <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.3em] opacity-60">
            <a href="#" className="hover:text-accent transition-colors">Twitter / X</a>
            <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
