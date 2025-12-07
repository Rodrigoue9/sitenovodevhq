import React, { useState } from 'react';
import { getWhatsAppLink } from '../constants';

interface ContactFormProps {
  serviceName?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ serviceName }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá! Meu nome é *${formData.name}*. \nTenho interesse em: *${serviceName || 'Serviços Gerais'}*. \n\nMensagem: ${formData.message}`;
    window.open(getWhatsAppLink(text), '_blank');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
      <div className="group relative">
        <input
          type="text"
          required
          placeholder="SEU NOME"
          className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/50 transition-colors"
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>

      <div className="group relative">
        <input
          type="email"
          required
          placeholder="SEU EMAIL"
          className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/50 transition-colors"
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
      </div>

      <div className="group relative">
        <textarea
          rows={4}
          placeholder="FALE SOBRE SEU PROJETO"
          className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder:text-white/30 focus:outline-none focus:border-cyan/50 transition-colors resize-none"
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        />
      </div>

      <button
        type="submit"
        className="group relative w-full py-4 bg-white text-black font-display font-bold tracking-widest uppercase rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300"
      >
        <span className="absolute inset-0 bg-cyan translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        <span className="relative z-10 flex items-center justify-center gap-2">
          Enviar Proposta
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 11L11 1M11 1H3M11 1V9" />
          </svg>
        </span>
      </button>
    </form>
  );
};

export default ContactForm;