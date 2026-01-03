
import React from 'react';

const NavigationHub: React.FC = () => {
  const pillars = [
    { title: 'Trajetória', id: 'trajetoria', icon: 'fa-route' },
    { title: 'Mentorias', id: 'mentorias', icon: 'fa-users-gear' },
    { title: 'Palestras', id: 'palestras', icon: 'fa-microphone-lines' }
  ];

  return (
    <section className="py-16 md:py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-6 md:px-[10%] grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((item) => (
          <a key={item.id} href={`#${item.id}`} className="group glass-card p-10 flex flex-col items-center text-center hover:border-t-gold transition-all">
            <i className={`fas ${item.icon} text-gold text-3xl mb-8`}></i>
            <h3 className="text-xl font-black text-white uppercase tracking-widest">{item.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
};

export default NavigationHub;
