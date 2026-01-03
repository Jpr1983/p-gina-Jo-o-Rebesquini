
import React from 'react';

const Sectors: React.FC = () => {
  const sectors = ['SAÚDE', 'IMÓVEIS', 'INDÚSTRIA', 'SEGUROS', 'MERCADO FINANCEIRO', 'EVENTOS'];
  return (
    <div className="bg-[#05090f] py-20 border-y border-gold/5">
      <div className="px-6 md:px-[10%] flex flex-wrap justify-center gap-12 opacity-40">
        {sectors.map((s) => (
          <div key={s} className="text-[0.7rem] font-black tracking-[0.3em] text-light">{s}</div>
        ))}
      </div>
    </div>
  );
};

export default Sectors;
