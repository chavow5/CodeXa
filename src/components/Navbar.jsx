import { useState } from "react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-gray-200 z-50 py-4">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img src="/logo-CodeXa-Horizontal.png" alt="Logo CodeXa" className="w-25 h-12" />
          {/* <span className="ml-2 text-2xl font-extrabold text-gray-800">Codexa</span> */}
        </div>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#servicios" className="text-gray-700 font-medium">Servicios</a>
          <a href="#nosotros" className="text-gray-700 font-medium">Nosotros</a>
          <a href="#testimonios" className="text-gray-700 font-medium">Testimonios</a>
          <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700">
            Contactar
          </button>
        </div>
      </div>
    </nav>
  );
}
