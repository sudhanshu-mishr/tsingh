import React, { useEffect, useRef } from 'react';

interface CountryDetail {
  id: string;
  name: string;
  videoUrl: string;
  description: string;
  politicalInsight: string;
}

const countries: CountryDetail[] = [
  {
    id: '01',
    name: 'India',
    videoUrl: 'https://player.vimeo.com/external/510851410.sd.mp4?s=6317b18973d421d3f2d87e0b510705a392823617&profile_id=164&oauth2_token_id=57447761',
    description: 'Golden hour drone shot over the ancient ghats of Varanasi and the Ganges.',
    politicalInsight: 'The world\'s most complex and vibrant democratic experiment, balancing diversity and development.'
  },
  {
    id: '02',
    name: 'Switzerland',
    videoUrl: 'https://player.vimeo.com/external/391167576.sd.mp4?s=16e35248679f22501a307040e3223f6684e207d5&profile_id=164&oauth2_token_id=57447761',
    description: 'Breathtaking aerial glide over snow-capped Swiss Alps and turquoise lakes.',
    politicalInsight: 'The pinnacle of direct democracy, neutrality, and institutional stability in a changing world.'
  },
  {
    id: '03',
    name: 'Japan',
    videoUrl: 'https://player.vimeo.com/external/459389137.sd.mp4?s=99368d4924619d08e54737d2f9d50193d5669d67&profile_id=164&oauth2_token_id=57447761',
    description: 'Slow zoom on Himeji Castle framed by drifting cherry blossoms.',
    politicalInsight: 'A unique synthesis of deep-rooted tradition and ultra-modern institutional stability.'
  },
  {
    id: '04',
    name: 'Italy',
    videoUrl: 'https://player.vimeo.com/external/510850877.sd.mp4?s=d865d1c276336338e914757c2317822941017e47&profile_id=164&oauth2_token_id=57447761',
    description: 'Positano’s pastel homes cascading to sea in golden hour light.',
    politicalInsight: 'The cradle of modern political thought and a vibrant tapestry of regional governance.'
  },
  {
    id: '05',
    name: 'France',
    videoUrl: 'https://player.vimeo.com/external/363836189.sd.mp4?s=70a9277d37d0d0f7d568b865a075231739f1c50a&profile_id=164&oauth2_token_id=57447761',
    description: 'Cinematic reveal of Eze village perched over the Mediterranean.',
    politicalInsight: 'The definitive state-centric model of public administration and secular governance.'
  }
];

const CountrySection: React.FC<{ country: CountryDetail }> = ({ country }) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-20');
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div id={`country-${country.id}`} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      >
        <source src={country.videoUrl} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80"></div>
      
      <div 
        ref={sectionRef}
        className="relative z-10 text-center px-6 transition-all duration-1000 ease-out opacity-0 translate-y-20"
      >
        <span className="text-accent font-serif text-2xl md:text-3xl mb-4 block">{country.id}</span>
        <h3 className="text-6xl md:text-[10rem] font-bold tracking-tighter uppercase mb-6 leading-none text-white">
          {country.name}
        </h3>
        <p className="text-xl md:text-3xl text-white/80 max-w-3xl mx-auto font-light italic mb-8">
          "{country.politicalInsight}"
        </p>
        <div className="w-24 h-px bg-accent/50 mx-auto mb-8"></div>
        <p className="text-sm uppercase tracking-[0.4em] text-white/40">Global Perspective</p>
      </div>
    </div>
  );
};

const TopCountries: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-theme-bg">
      {/* Intro Menu Section */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-theme-bg py-32 px-6 md:px-24 border-b border-theme-text/5 transition-colors duration-500">
        <div className="relative z-10 w-full max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-[9rem] font-bold leading-[0.85] tracking-tighter mb-20 uppercase opacity-90 select-none font-serif text-theme-text">
            My top 5<br />
            <span className="text-accent italic">favorite</span><br />
            Countries
          </h2>

          <div className="grid gap-0">
            {countries.map((country) => (
              <div
                key={country.id}
                onClick={() => scrollTo(`country-${country.id}`)}
                className="group flex items-center py-12 border-b border-theme-text/10 cursor-pointer transition-all duration-500 hover:bg-theme-text/[0.03] px-6"
              >
                <div className="flex items-center gap-12 w-full">
                  <span className="text-2xl font-serif text-theme-text/20 group-hover:text-accent transition-colors duration-300">
                    {country.id}
                  </span>
                  
                  <div className="flex flex-grow items-center justify-between group-hover:translate-x-8 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                    <h3 className="text-4xl md:text-7xl font-bold tracking-tight uppercase text-theme-text font-serif">
                      {country.name}
                    </h3>
                    
                    <div className="flex items-center gap-6 opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <span className="text-theme-text/40 uppercase tracking-[0.2em] text-[10px] font-black hidden md:block">Explore Vision</span>
                      <svg 
                        className="w-10 h-10 text-accent transition-transform duration-500 group-hover:scale-125" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cinematic Detail Sections - These stay dark as they rely on background video */}
      {countries.map((country) => (
        <CountrySection key={country.id} country={country} />
      ))}
    </div>
  );
};

export default TopCountries;