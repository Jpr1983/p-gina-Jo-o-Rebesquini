
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="trajetoria" className="py-24 md:py-40 px-6 md:px-[10%] bg-primary relative overflow-hidden scroll-mt-24 border-t border-gold/10">
      <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-32 relative z-10">
        <div className="lg:w-1/2 sticky top-32 group">
          <div className="relative">
            <div className="absolute -inset-4 border border-gold/20 translate-x-6 translate-y-6 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-700"></div>
            <img src="https://i.postimg.cc/JzmxCVPr/EU.jpg" alt="João Rebesquini" className="relative w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl" />
            <div className="absolute bottom-10 -left-10 bg-gold p-8 hidden md:block shadow-2xl z-20">
              <span className="block text-primary font-black text-5xl italic">+19</span>
              <span className="text-primary font-bold text-xs uppercase tracking-widest">Anos de Estrada</span>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2">
          <span className="text-gold text-xs font-bold tracking-[0.4em] uppercase mb-4 block">A História por trás do Método</span>
          <h2 className="text-4xl md:text-6xl font-montserrat font-black text-white mb-10 leading-[1.1]">
            DO FRONT AO <br /> <span className="text-gradient-gold italic font-extrabold">ESTRATEGISTA</span>
          </h2>
          <div className="space-y-8 text-light/70 leading-relaxed text-lg font-light">
            <p>Minha trajetória não foi construída em salas de aula climatizadas, mas no <strong className="text-white">asfalto quente de 6 dos mercados mais agressivos</strong> do Brasil.</p>
            <div className="space-y-10 py-8">
              <div className="relative pl-8 border-l border-gold/20">
                <div className="absolute w-3 h-3 bg-gold left-[-6px] top-2 rounded-full shadow-[0_0_10px_#D4AF37]"></div>
                <h4 className="text-white font-bold uppercase text-sm tracking-widest mb-2">A Base: 2005 - 2012</h4>
                <p className="text-sm leading-relaxed text-light/40">Imersão total em vendas transacionais e complexas.</p>
              </div>
              <div className="relative pl-8 border-l border-gold/20">
                <div className="absolute w-3 h-3 bg-gold left-[-6px] top-2 rounded-full shadow-[0_0_10px_#D4AF37]"></div>
                <h4 className="text-white font-bold uppercase text-sm tracking-widest mb-2">A Maestria: Presente</h4>
                <p className="text-sm leading-relaxed text-light/40">Consolidação do método <strong className="text-white">Elite Closer</strong>.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
