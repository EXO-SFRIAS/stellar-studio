import Link from "next/link";
import React from "react";
import { Star } from "lucide-react";

const MainHeader = () => {
  return (
    <nav className="flex items-center justify-between px-30 py-8  ">
      <div className="flex items-center gap-6">
        <Link
          href="#inicio"
          className="px-6 py-2 border border-white/30 rounded-full text-white hover:bg-white/10 transition-colors"
        >
          Inicio
        </Link>
        <Link
          href="#trabajos"
          className="px-6 py-2 border border-white/30 rounded-full text-white hover:bg-white/10 transition-colors"
        >
          Trabajos
        </Link>
      </div>

      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <Star className="w-5 h-5 text-black fill-black" />
        </div>
        <span className="text-white text-xl font-semibold">
          Stellar<span className="font-light">Studio</span>
        </span>
      </div>

      <div className="flex items-center gap-6">
        <Link
          href="#sobre-mi"
          className="px-6 py-2 border border-white/30 rounded-full text-white hover:bg-white/10 transition-colors"
        >
          Sobre mi
        </Link>
        <Link
          href="#contacto"
          className="px-6 py-2 border border-white/30 rounded-full text-white hover:bg-white/10 transition-colors"
        >
          Contacto
        </Link>
      </div>
    </nav>
  );
};

export default MainHeader;
