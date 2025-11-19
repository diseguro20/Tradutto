import React from 'react';
import { ShieldCheck, Menu } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'services' | 'validate' | 'client') => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const getLinkClass = (page: string) => {
    const isActive = currentPage === page;
    return `cursor-pointer px-3 py-2 text-sm font-medium transition ${
      isActive ? 'text-white border-b-2 border-gold-500' : 'text-gray-300 hover:text-white'
    }`;
  };

  return (
    <nav className="bg-navy-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div 
            className="flex items-center space-x-3 cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <ShieldCheck className="h-8 w-8 text-gold-400" />
            <span className="font-serif text-xl font-bold tracking-wide">JuraTranslate <span className="text-gold-500 font-light">AI</span></span>
          </div>
          <div className="hidden md:flex space-x-8 items-center">
            <button onClick={() => onNavigate('home')} className={getLinkClass('home')}>Início</button>
            <button onClick={() => onNavigate('services')} className={getLinkClass('services')}>Serviços</button>
            <button onClick={() => onNavigate('validate')} className={getLinkClass('validate')}>Validar Selo</button>
            <button 
              onClick={() => onNavigate('client')} 
              className="bg-gold-600 text-white px-4 py-2 rounded-md text-sm font-bold hover:bg-gold-500 transition shadow-md"
            >
              Área do Cliente
            </button>
          </div>
          <div className="md:hidden text-gray-300">
            <Menu className="h-6 w-6" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;