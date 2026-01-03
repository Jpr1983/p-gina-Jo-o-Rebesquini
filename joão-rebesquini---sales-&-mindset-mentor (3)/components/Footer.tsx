
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 md:px-[10%] bg-primary border-t border-gold/5 text-center">
      <div className="text-2xl font-montserrat font-black tracking-[0.2em] text-white mb-4">JOÃO <span className="text-gold">REBESQUINI</span></div>
      <p className="text-light/30 text-xs tracking-widest uppercase">© {new Date().getFullYear()} João Rebesquini Mastery.</p>
    </footer>
  );
};

export default Footer;
