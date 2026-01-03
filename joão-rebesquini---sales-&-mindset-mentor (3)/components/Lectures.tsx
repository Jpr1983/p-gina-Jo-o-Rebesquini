
import React from 'react';

const Lectures: React.FC = () => {
  const whatsappLink = "https://wa.me/5511952144490?text=Ol%C3%A1!%20Senti%20que%20suas%20mentorias%20e%20palestras%20podem%20ser%20o%20meu%20pr%C3%B3ximo.%20Pode%20me%20ajudar%3F";

  return (
    <section id="palestras" className="py-24 md:py-40 px-6 md:px-[10%] bg-primary relative scroll-mt-24 border-t border-gold/10">
      <div className="flex flex-col lg:flex-row gap-20 items-start">
        <div className="lg:w-1/3 sticky top-32">
          <h2 className="text-4xl md:text-5xl font-montserrat font-black text-white mb-8">PALESTRAS <span className="text-gradient-gold italic">CORPORATIVAS</span></h2>
          <p className="text-light/50 mb-10">Leve a vivência real de 19 anos de estrada para o seu evento.</p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-gold font-bold uppercase tracking-[0.2em] text-xs border-b-2 border-gold/20 hover:border-gold transition-all pb-2">SOLICITAR ORÇAMENTO <i className="fas fa-arrow-right ml-3 text-[10px]"></i></a>
        </div>
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-10 glass-card border border-gold/10 hover:border-gold/30">
            <h4 className="text-xl font-bold text-white mb-4 uppercase">O Código do Fechamento X1</h4>
            <p className="text-light/40 text-sm">Encurte o ciclo de venda e garanta o 'sim'.</p>
          </div>
          <div className="p-10 glass-card border border-gold/10 hover:border-gold/30">
            <h4 className="text-xl font-bold text-white mb-4 uppercase">Neurociência da Venda</h4>
            <p className="text-light/40 text-sm">Desvendando os gatilhos subconscientes.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Lectures;
