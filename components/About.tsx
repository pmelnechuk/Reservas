import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 scroll-mt-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold font-poppins text-brand-green mb-6">Sobre Selvarena</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed mb-12">
          En Selvarena, fusionamos la adrenalina del beach vóley con la paz y la majestuosidad de la selva. Nuestra cancha de arena profesional está rodeada de vegetación exuberante, creando un ambiente inigualable para jugar, competir y conectar con la naturaleza. Es más que un juego, es una escapada.
          <br /><br />
          Hemos cuidado cada detalle para ofrecerte la mejor experiencia: desde la arena de calidad profesional que cuida tus articulaciones hasta nuestro sistema de iluminación, perfecto para desafiar a tus amigos en emocionantes partidos nocturnos. Además, contamos con cómodas áreas de descanso donde podrás relajarte y recargar energías entre sets, siempre inmerso en los sonidos y la frescura del entorno natural.
          <br /><br />
          Ya sea que busques un entrenamiento intenso, una tarde divertida con amigos y familia, o simplemente un lugar diferente para desconectar de la rutina, Selvarena es tu lugar. Abrimos nuestras puertas a jugadores de todos los niveles, desde principiantes curiosos hasta atletas experimentados. ¡Vení a vivir el vóley de una manera que nunca imaginaste!
        </p>
      </div>
    </section>
  );
};