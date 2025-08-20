export default function Hero() {
  return (
    <section className="pt-32 pb-16 bg-gradient-to-br from-white via-gray-100 to-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold inline-block mb-6">
            ✨ Soluciones Innovadoras
          </span>
          <h1 className="text-5xl font-extrabold leading-tight mb-6 text-gray-900">
            Soluciones de Software <span className="text-purple-600">Innovadoras</span> Hechas a Medida
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Creamos aplicaciones fluidas, sistemas web dinámicos y páginas estáticas responsivas que impulsan tu negocio hacia el futuro digital.
          </p>
          <div className="flex gap-4 mb-8">
            <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700">
              Comenzar Hoy →
            </button>
            <button className="border-2 border-purple-600 text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50">
              Ver Nuestro Trabajo
            </button>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-extrabold text-gray-900">50+</div>
              <div className="text-sm text-gray-500">Proyectos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-gray-900">7</div>
              <div className="text-sm text-gray-500">Desarrolladores</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-extrabold text-gray-900">100%</div>
              <div className="text-sm text-gray-500">Satisfacción</div>
            </div>
          </div>
        </div>

        {/* Imagen */}
        <div className="flex justify-center">
          <img src="/codexa-logo.png" alt="Codexa Logo" className="w-96 h-96" />
        </div>
      </div>
    </section>
  );
}
