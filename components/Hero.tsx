
import React from 'react';

interface HeroProps {
  onReserveClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onReserveClick }) => {
  return (
    <header className="relative h-screen flex items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
      <img src="https://picsum.photos/seed/jungle-volley/1920/1080" alt="Cancha de beach volley en la selva" className="absolute inset-0 w-full h-full object-cover"/>
      <div className="relative z-10 p-4">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold font-poppins mb-4 drop-shadow-lg">
          Beach Vóley en el Corazón de la Selva
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
          Una experiencia única donde el deporte y la naturaleza se encuentran.
        </p>
        <button 
          onClick={onReserveClick}
          className="bg-brand-turquoise text-white font-bold py-3 px-8 text-lg rounded-full hover:bg-opacity-90 transition-all transform hover:scale-105"
        >
          Reservar Ahora
        </button>
      </div>
    </header>
  );
};