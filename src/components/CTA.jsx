export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white text-center">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-6">
          ¿Listo para Transformar tu Idea en Realidad?
        </h2>
        <p className="text-lg mb-8 opacity-90">
          Únete a más de 50 empresas que han confiado en Codexa para llevar sus proyectos al siguiente nivel.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Comenzar Proyecto
          </button>
          <button className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600">
            Agendar Consulta
          </button>
        </div>
      </div>
    </section>
  );
}
