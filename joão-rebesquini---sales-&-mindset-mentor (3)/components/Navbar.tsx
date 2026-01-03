
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const whatsappLink = "https://wa.me/5511952144490?text=Ol%C3%A1!%20Senti%20que%20suas%20mentorias%20e%20palestras%20podem%20ser%20o%20meu%20pr%C3%B3ximo.%20Pode%20me%20ajudar%3F";

  const navLinks = [
    { label: 'Trajetória', id: 'trajetoria' },
    { label: 'Mentorias', id: 'mentorias' },
    { label: 'Palestras', id: 'palestras' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 md:px-[8%] py-5 flex justify-between items-center border-b border-gold/10 ${isScrolled ? 'bg-primary/95 backdrop-blur-md py-4' : 'bg-transparent'}`}>
      <div className="text-xl md:text-2xl font-montserrat font-black tracking-[0.2em] text-white">
        JOÃO <span className="text-gold">REBESQUINI</span>
      </div>
      <nav className="hidden md:flex items-center space-x-10">
        {navLinks.map((link) => (
          <a key={link.id} href={`#${link.id}`} onClick={(e) => handleScrollTo(e, link.id)} className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70 hover:text-gold transition-all duration-300">
            {link.label}
          </a>
        ))}
        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="ml-4 border border-gold/30 hover:border-gold text-gold px-6 py-2 text-[10px] font-bold uppercase tracking-widest transition-all">
          Contato
        </a>
      </nav>
      <button className="md:hidden text-gold text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>
      {isMenuOpen && (
        <div className="fixed inset-0 top-[70px] bg-primary z-40 flex flex-col p-10 space-y-8 md:hidden">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={(e) => handleScrollTo(e, link.id)} className="text-xl font-black uppercase tracking-widest text-white border-b border-gold/10 pb-4">
              {link.label}
            </a>
          ))}
          <a href={whatsappLink} className="bg-gold text-primary p-5 text-center font-black uppercase tracking-widest">
            Falar no WhatsApp
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
