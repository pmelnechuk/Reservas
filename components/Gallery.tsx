import React, { useState } from 'react';

const images = [
  "https://picsum.photos/seed/selvarena1/800/600",
  "https://picsum.photos/seed/selvarena2/800/600",
  "https://picsum.photos/seed/selvarena3/800/600",
  "https://picsum.photos/seed/selvarena4/800/600",
  "https://picsum.photos/seed/selvarena5/800/600",
  "https://picsum.photos/seed/selvarena6/800/600",
];

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 scroll-mt-16">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold font-poppins text-center text-brand-green mb-12">Nuestra Cancha</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg cursor-pointer transform hover:scale-105 transition-transform duration-300" onClick={() => setSelectedImage(src)}>
              <img src={src} alt={`Galería de Selvarena ${index + 1}`} className="w-full h-64 object-cover" />
            </div>
          ))}
        </div>
      </div>
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="Vista ampliada" className="max-w-full max-h-[90vh] rounded-lg" />
        </div>
      )}
    </section>
  );
};