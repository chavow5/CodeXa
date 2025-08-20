export default function Footer() {
  return (
    <footer className="py-12 bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
        {/* Logo */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/codexa-logo.png" alt="Codexa Logo" className="w-8 h-8" />
            <span className="text-xl font-extrabold text-white">Codexa</span>
          </div>
          <p className="text-gray-400">
            Soluciones de software innovadoras que impulsan tu negocio hacia el futuro digital.
          </p>
        </div>

        {/* Servicios */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Servicios</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Aplicaciones Móviles</a></li>
            <li><a href="#" className="hover:text-white">Sistemas Web</a></li>
            <li><a href="#" className="hover:text-white">Páginas Estáticas</a></li>
            <li><a href="#" className="hover:text-white">Consultoría</a></li>
          </ul>
        </div>

        {/* Empresa */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Empresa</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Sobre Nosotros</a></li>
            <li><a href="#" className="hover:text-white">Equipo</a></li>
            <li><a href="#" className="hover:text-white">Carreras</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contacto</h3>
          <ul className="space-y-2">
            <li>info@codexa.com</li>
            <li>+1 (555) 123-4567</li>
            <li>Ciudad, País</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500 text-sm">
        © 2024 Codexa. Todos los derechos reservados.
      </div>
    </footer>
  );
}
