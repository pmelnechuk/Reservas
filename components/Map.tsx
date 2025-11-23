import React from 'react';

export const Map: React.FC = () => {
  // Real location: Av. Guayaba 1475, N3360 Oberá, Misiones
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3551.487920436511!2d-55.13013832431658!3d-27.42273151528628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94f8f41630b91d43%3A0x6734c38d21c4323e!2sAv.%20Guayaba%201475%2C%20N3360%20Ober%C3%A1%2C%20Misiones!5e0!3m2!1sen!2sar!4v1719505500859!5m2!1sen!2sar";

  return (
    <section id="location" className="py-20 scroll-mt-16">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold font-poppins text-center text-brand-green mb-12">Encontranos Acá</h2>
        <div className="w-full h-80 sm:h-96 rounded-lg shadow-lg overflow-hidden">
          <iframe
            src={mapSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de Selvarena"
          ></iframe>
        </div>
      </div>
    </section>
  );
};