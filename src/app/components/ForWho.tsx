import { Briefcase, TrendingUp, UserCheck, Building2, Users } from 'lucide-react';

export function ForWho() {
  const audiences = [
    {
      icon: Briefcase,
      title: 'Empreendedores iniciantes',
      description: 'Começando sua jornada no empreendedorismo'
    },
    {
      icon: TrendingUp,
      title: 'Empresários em crescimento',
      description: 'Buscando expandir seus negócios'
    },
    {
      icon: UserCheck,
      title: 'Profissionais liberais',
      description: 'Construindo sua rede de contatos'
    },
    {
      icon: Building2,
      title: 'Donos de PMEs',
      description: 'Pequenas e médias empresas em expansão'
    },
    {
      icon: Users,
      title: 'Pessoas que valorizam networking',
      description: 'Acreditam no poder das conexões'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Para quem é a UNN
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {audiences.map((audience, index) => (
            <div 
              key={index}
              className="p-6 bg-white rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <audience.icon className="text-blue-600" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {audience.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {audience.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto text-center mt-12 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl">
          <p className="text-xl md:text-2xl text-white font-semibold">
            Se você acredita que crescer sozinho é mais difícil, a UNN é para você.
          </p>
        </div>
      </div>
    </section>
  );
}
