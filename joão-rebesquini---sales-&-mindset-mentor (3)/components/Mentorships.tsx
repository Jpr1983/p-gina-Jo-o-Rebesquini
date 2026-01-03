
import React from 'react';

const Mentorships: React.FC = () => {
  const whatsappLink = "https://wa.me/5511952144490?text=Ol%C3%A1!%20Senti%20que%20suas%20mentorias%20e%20palestras%20podem%20ser%20o%20meu%20pr%C3%B3ximo.%20Pode%20me%20ajudar%3F";

  return (
    <section id="mentorias" className="py-24 md:py-40 px-6 md:px-[10%] bg-accent relative overflow-hidden scroll-mt-24 border-t border-gold/10">
      <div className="text-center mb-24">
        <span className="text-gold text-xs font-bold tracking-[0.5em] uppercase mb-4 block">Aceleração de Resultados</span>
        <h2 className="text-4xl md:text-7xl font-montserrat font-black text-white mb-6 uppercase tracking-tighter">
          METODOLOGIAS DE <span className="text-gradient-gold italic">MENTORIA</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
        <div className="glass-card p-12 md:p-16 relative group transition-all duration-500 hover:border-gold/40 flex flex-col h-full bg-[#0d151f]">
          <h3 className="text-3xl font-montserrat font-black text-white mb-6 uppercase">INDIVIDUAL</h3>
          <ul className="space-y-6 mb-12 flex-grow">
            <li className="flex items-start text-light/70"><i className="fas fa-circle-check text-gold mt-1 mr-4"></i>Auditoria de Scripts</li>
            <li className="flex items-start text-light/70"><i className="fas fa-circle-check text-gold mt-1 mr-4"></i>Sessões 1-on-1</li>
          </ul>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-6 bg-gold text-primary font-black uppercase tracking-widest hover:bg-white transition-all">APLICAR AGORA</a>
        </div>
        <div className="glass-card p-12 md:p-16 relative group transition-all duration-500 hover:border-gold/40 flex flex-col h-full bg-[#0d151f]">
          <h3 className="text-3xl font-montserrat font-black text-white mb-6 uppercase">EM GRUPO</h3>
          <ul className="space-y-6 mb-12 flex-grow">
            <li className="flex items-start text-light/70"><i className="fas fa-check-double text-gold mt-1 mr-4"></i>Imersão em Neurovendas</li>
            <li className="flex items-start text-light/70"><i className="fas fa-check-double text-gold mt-1 mr-4"></i>Networking de Elite</li>
          </ul>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-6 border border-gold text-gold font-black uppercase tracking-widest hover:bg-gold hover:text-primary transition-all">LISTA DE ESPERA</a>
        </div>
      </div>
    </section>
  );
};

export default Mentorships;
