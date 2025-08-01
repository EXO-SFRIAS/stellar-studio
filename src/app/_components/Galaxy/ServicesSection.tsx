import React from "react";

const ServicesSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-20">
      {/* Branding Creativo */}
      <div className="space-y-4 group">
        <div className="w-full rounded-full h-1.5 group-hover:bg-pink-500 transition-all bg-gray-300/50 mb-4"></div>
        <h3 className="text-white text-2xl font-semibold">Branding Creativo</h3>
        <p className="text-gray-300 text-sm leading-relaxed">
          Construimos identidades visuales únicas y memorables.
        </p>
      </div>

      {/* Diseño editorial */}
      <div className="space-y-4 group">
        <div className="w-full rounded-full h-1.5 group-hover:bg-pink-500 transition-all duration-200 bg-gray-300/50 mb-4"></div>
        <h3 className="text-white text-2xl font-semibold">Diseño editorial</h3>
        <p className="text-gray-300 text-sm leading-relaxed">
          Maquetamos catálogos, revistas y presentaciones profesionales.
        </p>
      </div>

      {/* Web Interactiva */}
      <div className="space-y-4 group">
        <div className="w-full rounded-full h-1.5 group-hover:bg-pink-500 transition-all bg-gray-300/50 mb-4"></div>
        <h3 className="text-white text-2xl font-semibold">Web Interactiva</h3>
        <p className="text-gray-300 text-sm leading-relaxed">
          Diseño UX/UI funcional, visual y centrado en el usuario.
        </p>
      </div>

      {/* Social media */}
      <div className="space-y-4 group">
        <div className="w-full rounded-full h-1.5 group-hover:bg-pink-500 transition-all bg-gray-300/50 mb-4"></div>
        <h3 className="text-white text-2xl font-semibold">Social media</h3>
        <p className="text-gray-300 text-sm leading-relaxed">
          Creamos contenido visual estratégico para redes sociales.
        </p>
      </div>
    </div>
  );
};

export default ServicesSection;
