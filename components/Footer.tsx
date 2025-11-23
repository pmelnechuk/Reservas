import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-green text-white py-12">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold font-poppins mb-4">Selvarena</h3>
        <p className="mb-6">Av. Guayaba 1475, N3360 Oberá, Misiones</p>
        <div className="flex justify-center space-x-4 sm:space-x-6 mb-8">
          <a href="#" className="hover:text-brand-turquoise transition-colors">Instagram</a>
          <a href="#" className="hover:text-brand-turquoise transition-colors">Facebook</a>
          <a href="#" className="hover:text-brand-turquoise transition-colors">WhatsApp</a>
        </div>
        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Selvarena. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};