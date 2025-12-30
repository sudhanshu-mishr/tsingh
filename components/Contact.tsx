import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-theme-bg transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="glass-card rounded-[3rem] p-8 md:p-16 border border-theme-text/10 flex flex-col lg:flex-row gap-16 shadow-2xl">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 font-serif leading-tight">Let's <span className="text-accent italic">Collaborate</span></h2>
            <p className="text-xl opacity-70 mb-12 font-light leading-relaxed">
              Looking for an analytical, research-driven political science mind for your next project, internship, or global collaboration?
            </p>
            
            <div className="space-y-8">
              <a 
                href="https://www.instagram.com/trinaabh_singh/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 text-theme-text/60 hover:text-accent transition-all group"
              >
                <div className="w-14 h-14 bg-theme-text/5 rounded-full flex items-center justify-center group-hover:bg-accent/10 group-hover:scale-110 transition-all">
                  <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259 0.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-theme-text font-black uppercase tracking-widest text-xs">Instagram</span>
                  <span className="text-sm opacity-50">@trinaabh_singh</span>
                </div>
              </a>
              <a href="mailto:trinaabhsaini2905@gmail.com" className="flex items-center gap-6 text-theme-text/60 hover:text-accent transition-all group">
                <div className="w-14 h-14 bg-theme-text/5 rounded-full flex items-center justify-center group-hover:bg-accent/10 group-hover:scale-110 transition-all text-xl">
                  📧
                </div>
                <div className="flex flex-col">
                  <span className="text-theme-text font-black uppercase tracking-widest text-xs">Email</span>
                  <span className="text-sm opacity-50">trinaabhsaini2905@gmail.com</span>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:w-1/2">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black opacity-30 uppercase mb-3 tracking-widest">Name</label>
                  <input type="text" className="w-full bg-theme-text/5 border border-theme-text/10 rounded-2xl p-4 focus:outline-none focus:border-accent text-theme-text transition-colors placeholder-theme-text/20" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-[10px] font-black opacity-30 uppercase mb-3 tracking-widest">Organization</label>
                  <input type="text" className="w-full bg-theme-text/5 border border-theme-text/10 rounded-2xl p-4 focus:outline-none focus:border-accent text-theme-text transition-colors placeholder-theme-text/20" placeholder="Think Tank / Media" />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black opacity-30 uppercase mb-3 tracking-widest">Email</label>
                <input type="email" className="w-full bg-theme-text/5 border border-theme-text/10 rounded-2xl p-4 focus:outline-none focus:border-accent text-theme-text transition-colors placeholder-theme-text/20" placeholder="trinaabhsaini2905@gmail.com" />
              </div>
              <div>
                <label className="block text-[10px] font-black opacity-30 uppercase mb-3 tracking-widest">Message</label>
                <textarea rows={4} className="w-full bg-theme-text/5 border border-theme-text/10 rounded-2xl p-4 focus:outline-none focus:border-accent text-theme-text transition-colors placeholder-theme-text/20" placeholder="How can we advance global governance together?"></textarea>
              </div>
              <button className="w-full py-5 bg-accent hover:bg-[#a01830] transition-all font-black uppercase tracking-[0.2em] text-white text-[11px] rounded-full shadow-2xl shadow-accent/30 mt-4">
                Send Research Invitation
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-24 text-center opacity-30 text-[10px] uppercase font-black tracking-[0.5em]">
          © 2024 Mr. Trinaabh Singh. All Rights Reserved. | Dedicated to Objective Analysis.
        </div>
      </div>
    </section>
  );
};

export default Contact;