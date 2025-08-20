export default function Testimonials() {
  const testimonials = [
    {
      name: "María Rodríguez",
      role: "CEO, TechStart",
      avatar: "MR",
      text: "Codexa transformó completamente nuestra presencia digital. Su equipo entendió perfectamente nuestras necesidades y entregó una solución excepcional.",
    },
    {
      name: "Carlos López",
      role: "CTO, InnovateCorp",
      avatar: "CL",
      text: "La calidad del código y la atención al detalle de Codexa es impresionante. Nuestro sistema web funciona perfectamente y es muy fácil de mantener.",
    },
    {
      name: "Ana Silva",
      role: "Fundadora, AppVenture",
      avatar: "AS",
      text: "Profesionales, rápidos y con una comunicación excelente. La aplicación móvil que desarrollaron superó todas nuestras expectativas.",
    },
  ];

  return (
    <section id="testimonios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            Testimonios
          </span>
          <h2 className="text-4xl font-extrabold text-gray-900">Lo Que Dicen Nuestros Clientes</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow">
              <div className="text-yellow-400 mb-4">★★★★★</div>
              <p className="text-gray-600 mb-6 italic">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
