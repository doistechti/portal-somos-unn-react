import { Handshake, Rocket, Lightbulb, TrendingUp } from 'lucide-react';

export function WhatIsUNN() {
  const features = [
    {
      icon: Handshake,
      title: 'Conexões reais',
      description: 'Networking genuíno com empreendedores que compartilham seus valores'
    },
    {
      icon: Rocket,
      title: 'Crescimento coletivo',
      description: 'Juntos somos mais fortes e alcançamos resultados maiores'
    },
    {
      icon: Lightbulb,
      title: 'Troca de experiências',
      description: 'Aprenda com quem já passou pelos desafios que você enfrenta'
    },
    {
      icon: TrendingUp,
      title: 'Oportunidades de negócios',
      description: 'Parcerias estratégicas que geram resultados concretos'
    }
  ];

  return (
    <section id="sobre" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            O que é a UNN
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            A UNN nasceu para unir empreendedores que acreditam no crescimento colaborativo. Somos um grupo de networking focado em troca de experiências, conexões estratégicas e geração de oportunidades reais de negócios.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
