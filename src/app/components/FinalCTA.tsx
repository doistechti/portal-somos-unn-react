import { ArrowRight, Mail } from 'lucide-react';

export function FinalCTA() {
  return (
    <section id="cta-final" className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Faça parte da UNN
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Pronto para se conectar com empreendedores que pensam como você?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-white text-blue-600 rounded-full hover:bg-gray-100 transition-colors flex items-center gap-2 font-semibold">
              Quero entrar para a UNN
              <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 border-2 border-white text-white rounded-full hover:bg-white/10 transition-colors flex items-center gap-2">
              <Mail size={20} />
              Entre em contato
            </button>
          </div>
          <p className="text-white/80 mt-8 text-sm">
            Junte-se a centenas de empreendedores que já fazem parte da nossa comunidade
          </p>
        </div>
      </div>
    </section>
  );
}
