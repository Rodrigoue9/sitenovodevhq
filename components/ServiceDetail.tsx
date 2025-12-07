import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { SERVICES } from '../constants';
import ContactForm from './ContactForm';

const ServiceDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  const service = SERVICES.find(s => s.id === id);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    if (!service) {
      navigate('/');
      return;
    }

    // Entrance Animation
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.2 }
    );
  }, [id, service, navigate]);

  if (!service) return null;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 relative z-10 bg-bg">
      <div ref={containerRef} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column: Info */}
        <div>
          <button 
            onClick={() => navigate('/')}
            className="group flex items-center gap-2 text-silver/60 hover:text-cyan mb-8 text-xs uppercase tracking-widest transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="rotate-180 group-hover:-translate-x-1 transition-transform">
              <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Voltar
          </button>

          <h1 className="font-display text-5xl md:text-7xl text-white mb-6 leading-none">
            {service.title}
          </h1>
          
          <div className="w-20 h-1 bg-cyan mb-8" />
          
          <p className="font-sans text-lg text-silver leading-relaxed mb-12">
            {service.longDescription || service.description}
          </p>

          <div className="mb-12">
            <h3 className="font-accent text-white text-lg mb-6">O QUE ESTÁ INCLUSO:</h3>
            <ul className="grid gap-4">
              {service.features?.map((feature, i) => (
                <li key={i} className="flex items-center gap-4 text-silver/80">
                  <div className="w-1.5 h-1.5 bg-cyan rounded-full shadow-[0_0_10px_#00E5FF]" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm inline-block">
             <span className="block text-xs text-white/40 uppercase tracking-widest mb-1">Investimento Inicial</span>
             <span className="font-display text-2xl text-cyan">{service.price}</span>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="relative">
          <div className="sticky top-32 p-8 border border-white/10 rounded-2xl bg-[#0F0F0F]/80 backdrop-blur-xl shadow-2xl">
            <h3 className="font-display text-2xl text-white mb-2">Solicitar Orçamento</h3>
            <p className="text-sm text-silver/60 mb-8">Preencha os dados abaixo para iniciar o projeto.</p>
            <ContactForm serviceName={service.title} />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-10 right-10 w-64 h-64 bg-cyan/10 rounded-full blur-[100px] pointer-events-none -z-10" />
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-violet/10 rounded-full blur-[100px] pointer-events-none -z-10" />
        </div>

      </div>
    </div>
  );
};

export default ServiceDetail;