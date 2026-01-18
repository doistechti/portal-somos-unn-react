import { Link, Users, MessageCircle, Trophy } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Link,
      title: 'Conexão',
      description: 'Você entra para a comunidade UNN'
    },
    {
      number: '02',
      icon: Users,
      title: 'Networking',
      description: 'Participa de encontros, eventos e grupos exclusivos'
    },
    {
      number: '03',
      icon: MessageCircle,
      title: 'Troca',
      description: 'Compartilha experiências, aprendizados e desafios'
    },
    {
      number: '04',
      icon: Trophy,
      title: 'Crescimento',
      description: 'Gera parcerias, oportunidades e novos negócios'
    }
  ];

  return (
    <section id="como-funciona" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Como funciona
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600 transform -translate-y-1/2"></div>
              
              <div className="grid grid-cols-4 gap-8 relative">
                {steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4 relative z-10 shadow-lg">
                      <step.icon className="text-white" size={32} />
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-gray-200 mb-2">
                        {step.number}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                    <step.icon className="text-white" size={24} />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-1 flex-grow bg-gradient-to-b from-blue-600 to-purple-600 my-2"></div>
                  )}
                </div>
                <div className="flex-grow pb-8">
                  <div className="text-2xl font-bold text-gray-200 mb-1">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
