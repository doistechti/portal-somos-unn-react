import { Building2 } from 'lucide-react';

export function Partners() {
  // Placeholder logos com nomes de empresas fictícias
  const partners = [
    { name: 'TechStart', color: 'from-blue-600 to-blue-800' },
    { name: 'Innovate Co', color: 'from-purple-600 to-purple-800' },
    { name: 'Growth Hub', color: 'from-green-600 to-green-800' },
    { name: 'Digital Plus', color: 'from-orange-600 to-orange-800' },
    { name: 'Business Pro', color: 'from-red-600 to-red-800' },
    { name: 'Smart Solutions', color: 'from-indigo-600 to-indigo-800' },
    { name: 'Future Labs', color: 'from-teal-600 to-teal-800' },
    { name: 'Prime Group', color: 'from-pink-600 to-pink-800' },
    { name: 'Nexus Partners', color: 'from-cyan-600 to-cyan-800' },
    { name: 'Venture Capital', color: 'from-yellow-600 to-yellow-800' },
    { name: 'Elite Business', color: 'from-gray-700 to-gray-900' },
    { name: 'Alpha Corp', color: 'from-blue-500 to-purple-600' }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Parceiros da UNN
          </h2>
          <p className="text-lg text-gray-600">
            Empresas e marcas que caminham junto com a UNN
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Grid de parceiros */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex flex-col items-center justify-center p-4 hover:shadow-lg hover:scale-105 transition-all duration-300 group border border-gray-200 cursor-pointer"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${partner.color} rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform shadow-md`}>
                  <Building2 className="text-white" size={24} />
                </div>
                <div className="text-center">
                  <p className="text-xs md:text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                    {partner.name}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 text-center border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Quer se tornar um parceiro?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Junte-se às empresas que apoiam o crescimento do empreendedorismo no Brasil. Vamos construir oportunidades juntos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:opacity-90 transition-opacity font-semibold">
                Seja um parceiro
              </button>
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-full hover:border-blue-600 hover:text-blue-600 transition-colors font-semibold">
                Conheça os benefícios
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">12+</div>
            <div className="text-sm text-gray-600">Parceiros Ativos</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">50+</div>
            <div className="text-sm text-gray-600">Eventos Realizados</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-sm text-gray-600">Membros Conectados</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">100%</div>
            <div className="text-sm text-gray-600">Compromisso</div>
          </div>
        </div>
      </div>
    </section>
  );
}
