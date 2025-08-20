export default function Services() {
  const services = [
    {
      icon: "📱",
      title: "Aplicaciones Móviles",
      description:
        "Aplicaciones atractivas y fáciles de usar para todas las plataformas. Experiencias móviles que conectan con tus usuarios.",
      tags: ["React Native", "Flutter", "iOS", "Android"],
    },
    {
      icon: "🌐",
      title: "Sistemas Web",
      description:
        "Soluciones escalables que crecen con tu negocio. Sistemas robustos y seguros para impulsar tu empresa.",
      tags: ["Next.js", "Node.js", "PostgreSQL", "AWS"],
    },
    {
      icon: "💻",
      title: "Páginas Estáticas",
      description:
        "Diseños rápidos y responsivos que cautivan a tu audiencia. Sitios web optimizados para conversión y rendimiento.",
      tags: ["React", "Tailwind", "Vercel", "SEO"],
    },
  ];

  return (
    <section id="servicios" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-semibold inline-block mb-4">
            Nuestros Servicios
          </span>
          <h2 className="text-4xl font-extrabold mb-4 text-gray-900">Nuestra Experiencia</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ofrecemos soluciones completas de desarrollo de software adaptadas a las necesidades específicas de tu negocio.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow text-center">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {service.tags.map((tag, i) => (
                  <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
