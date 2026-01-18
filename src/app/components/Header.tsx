import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
            >
              UNN
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Sobre a UNN
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Como funciona
            </button>
            <button onClick={() => scrollToSection('valores')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Valores
            </button>
            <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-blue-600 transition-colors">
              Contato
            </button>
            <button 
              onClick={() => scrollToSection('cta-final')}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:opacity-90 transition-opacity"
            >
              Fazer parte
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
                Sobre a UNN
              </button>
              <button onClick={() => scrollToSection('como-funciona')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
                Como funciona
              </button>
              <button onClick={() => scrollToSection('valores')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
                Valores
              </button>
              <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
                Contato
              </button>
              <button 
                onClick={() => scrollToSection('cta-final')}
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:opacity-90 transition-opacity text-center"
              >
                Fazer parte
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
