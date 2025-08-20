export default function About() {
  const features = [
    { icon: "💻", title: "Código Limpio", subtitle: "Estándares altos" },
    { icon: "⚡", title: "Entrega Rápida", subtitle: "Tiempos optimizados" },
    { icon: "🔒", title: "Seguridad", subtitle: "Máxima protección" },
    { icon: "👥", title: "Soporte 24/7", subtitle: "Siempre disponibles" },
  ];

  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            Sobre Nosotros
          </span>
          <h2 className="text-4xl font-extrabold mb-6 text-gray-900">
            Un Equipo Dedicado a la <span className="text-purple-600">Excelencia</span>
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            En Codexa, somos un equipo dedicado de 7 desarrolladores apasionados, comprometidos con dar vida a tu visión utilizando tecnología de vanguardia y un enfoque centrado en la experiencia del usuario.
          </p>

          <div className="grid grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-xl">
                  {f.icon}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{f.title}</div>
                  <div className="text-sm text-gray-500">{f.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grid decorativo */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-4">
            <div className="h-32 bg-gradient-to-br from-purple-400 to-purple-700 rounded-xl" />
            <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl" />
          </div>
          <div className="flex flex-col gap-4 pt-8">
            <div className="h-48 bg-gradient-to-br from-purple-700 to-pink-500 rounded-xl" />
            <div className="h-32 bg-gradient-to-br from-purple-600 to-blue-500 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
