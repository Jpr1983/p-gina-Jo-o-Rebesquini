
import React from 'react';

const WhatsAppButton: React.FC = () => {
  const whatsappLink = "https://wa.me/5511952144490?text=Ol%C3%A1!%20Senti%20que%20suas%20mentorias%20e%20palestras%20podem%20ser%20o%20meu%20pr%C3%B3ximo.%20Pode%20me%20ajudar%3F";

  return (
    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="fixed bottom-8 right-8 w-16 h-16 bg-[#25d366] text-white rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 transition-transform z-[1001]">
      <i className="fab fa-whatsapp"></i>
    </a>
  );
};

export default WhatsAppButton;
