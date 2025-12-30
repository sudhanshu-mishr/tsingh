import React from 'react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      text: "Trinaabh possesses an exceptional ability to cut through the noise of daily politics and find the underlying institutional patterns. His research is both rigorous and timely.",
      author: "Dr. Elena Rossi",
      role: "Professor of Comparative Politics"
    },
    {
      text: "Among his peers, Trinaabh stands out for his commitment to evidence-based analysis. He doesn't just state opinions; he builds frameworks.",
      author: "Marcus Thorne",
      role: "Senior Policy Analyst, Global Think Tank"
    },
    {
      text: "A sharp mind with a gift for analytical writing. His contribution to our regional analysis was instrumental in understanding recent voter shifts.",
      author: "Sarah Jenkins",
      role: "Editor, Policy & Perspective Journal"
    }
  ];

  return (
    <section className="py-24 bg-theme-bg border-t border-theme-border transition-colors duration-500">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-serif">Professional Credibility</h2>
          <p className="opacity-60 max-w-lg mx-auto font-light">Voices from academia and the policy sector on Trinaabh’s analytical prowess.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-card p-10 rounded-[2.5rem] flex flex-col justify-between italic opacity-80 group">
              <div className="mb-8">
                <span className="text-accent text-5xl font-serif block mb-4 group-hover:scale-110 transition-transform origin-left">“</span>
                <p className="leading-relaxed text-lg font-light text-theme-text">
                  {t.text}
                </p>
              </div>
              <div className="not-italic">
                <div className="w-12 h-[1px] bg-accent mb-6"></div>
                <h4 className="font-bold text-theme-text">{t.author}</h4>
                <p className="text-[10px] opacity-50 uppercase tracking-[0.2em] font-black">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;