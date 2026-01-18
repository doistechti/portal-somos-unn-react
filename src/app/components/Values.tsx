import { Heart, Eye, Users, Shield, Lightbulb } from 'lucide-react';

export function Values() {
  const values = [
    {
      icon: Users,
      title: 'Colaboração',
      description: 'Acreditamos que juntos vamos mais longe'
    },
    {
      icon: Eye,
      title: 'Transparência',
      description: 'Relacionamentos baseados em honestidade e clareza'
    },
    {
      icon: Heart,
      title: 'Crescimento coletivo',
      description: 'O sucesso de um é o sucesso de todos'
    },
    {
      icon: Shield,
      title: 'Respeito',
      description: 'Valorizamos a diversidade e as diferentes perspectivas'
    },
    {
      icon: Lightbulb,
      title: 'Empreendedorismo consciente',
      description: 'Negócios que geram impacto positivo'
    }
  ];

  return (
    <section id="valores" className="py-16 md:py-24 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Nossos Valores
          </h2>
          <p className="text-lg text-gray-600">
            Os princípios que guiam a nossa comunidade
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {values.map((value, index) => (
            <div 
              key={index}
              className="p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <value.icon className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
