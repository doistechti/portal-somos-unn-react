import { Linkedin, Instagram, Mail, Phone } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contato" className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Logo and tagline */}
          <div className="md:col-span-2">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              UNN
            </div>
            <p className="text-gray-400 mb-4">
              Networking que gera resultados.
            </p>
            <p className="text-gray-500 text-sm">
              Conectando empreendedores e criando oportunidades reais desde 2024.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('sobre')} className="text-gray-400 hover:text-white transition-colors">
                  Sobre a UNN
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('como-funciona')} className="text-gray-400 hover:text-white transition-colors">
                  Como funciona
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('valores')} className="text-gray-400 hover:text-white transition-colors">
                  Valores
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('cta-final')} className="text-gray-400 hover:text-white transition-colors">
                  Fazer parte
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:contato@unn.com.br" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <Mail size={16} />
                  contato@unn.com.br
                </a>
              </li>
              <li>
                <a href="tel:+5511999999999" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                  <Phone size={16} />
                  (11) 99999-9999
                </a>
              </li>
            </ul>
            
            <div className="mt-6">
              <h3 className="font-semibold mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-purple-600 transition-colors">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} UNN - Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
