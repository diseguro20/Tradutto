import React from 'react';
import { Shield, Mic, FileText, Globe, Stamp, Scale, ArrowRight } from 'lucide-react';

interface ServicesViewProps {
  onCtaClick: () => void;
}

const ServicesView: React.FC<ServicesViewProps> = ({ onCtaClick }) => {
  const services = [
    {
      icon: <Shield className="h-10 w-10 text-gold-500" />,
      title: "Tradução Juramentada",
      description: "Documentos oficiais com validade legal (CNH, Diplomas, Certidões) assinados por tradutores públicos.",
      price: "A partir de R$ 80,00"
    },
    {
      icon: <FileText className="h-10 w-10 text-blue-400" />,
      title: "Tradução Técnica",
      description: "Manuais, bulas, patentes e relatórios técnicos com terminologia precisa para sua indústria.",
      price: "Sob Consulta"
    },
    {
      icon: <Stamp className="h-10 w-10 text-green-500" />,
      title: "Apostilamento de Haia",
      description: "Legalização internacional de documentos para validade em mais de 110 países signatários.",
      price: "Taxa Fixa"
    },
    {
      icon: <Mic className="h-10 w-10 text-purple-400" />,
      title: "Interpretação Simultânea",
      description: "Intérpretes profissionais para conferências, reuniões e eventos corporativos via Zoom ou presencial.",
      price: "Por Hora/Diária"
    },
    {
      icon: <Scale className="h-10 w-10 text-red-400" />,
      title: "Tradução Jurídica",
      description: "Contratos, peças processuais e procurações traduzidos por especialistas em Direito Internacional.",
      price: "Sob Consulta"
    },
    {
      icon: <Globe className="h-10 w-10 text-indigo-400" />,
      title: "Localização de Sites",
      description: "Adaptação cultural e linguística do seu website ou software para novos mercados globais.",
      price: "Por Projeto"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-navy-900 mb-4">Nossos Serviços</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Oferecemos soluções completas em idiomas com a segurança e precisão que você precisa.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
            <div className="bg-gray-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-navy-50 transition-colors">
              {service.icon}
            </div>
            <h3 className="font-bold text-xl text-navy-900 mb-3">{service.title}</h3>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">{service.description}</p>
            <div className="flex items-center justify-between border-t pt-4">
              <span className="text-xs font-bold text-gray-400 uppercase">{service.price}</span>
              <button 
                onClick={onCtaClick}
                className="text-gold-600 font-bold text-sm flex items-center hover:text-gold-700"
              >
                Solicitar <ArrowRight className="h-4 w-4 ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-navy-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10">
          <h3 className="text-3xl font-serif font-bold mb-4">Precisa de uma solução personalizada?</h3>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Nossa equipe de gerentes de projeto está pronta para atender demandas complexas e grandes volumes.
          </p>
          <button 
            onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
            className="bg-gold-500 text-navy-900 px-8 py-4 rounded-full font-bold hover:bg-gold-400 transition shadow-lg transform hover:scale-105"
          >
            Falar com Consultor
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicesView;