import React, { useState } from 'react';
import { ShieldCheck, Search, CheckCircle, XCircle, QrCode } from 'lucide-react';

const ValidateSealView: React.FC = () => {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'VALID' | 'INVALID'>('IDLE');

  const handleValidate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    
    // Mock validation logic
    if (code.length > 5 && code.toUpperCase().startsWith('JURA')) {
      setStatus('VALID');
    } else {
      setStatus('INVALID');
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="bg-navy-900 p-8 text-white text-center relative">
           <ShieldCheck className="h-16 w-16 mx-auto text-gold-500 mb-4" />
           <h2 className="text-2xl font-serif font-bold">Validador de Autenticidade</h2>
           <p className="text-gray-300 text-sm mt-2">
             Verifique a veracidade de qualquer documento emitido pela JuraTranslate AI.
           </p>
        </div>

        <div className="p-8 md:p-12">
          <form onSubmit={handleValidate} className="mb-10">
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
              Código do Selo ou Hash Digital
            </label>
            <div className="flex gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <QrCode className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setStatus('IDLE');
                  }}
                  placeholder="Ex: JURA-2024-X892"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-gold-500 focus:border-gold-500 shadow-sm uppercase tracking-widest"
                />
              </div>
              <button
                type="submit"
                className="bg-navy-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-navy-800 transition shadow-md flex items-center"
              >
                <Search className="h-5 w-5 mr-2" />
                Verificar
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 ml-1">
              O código pode ser encontrado no rodapé ou no selo digital do seu documento.
            </p>
          </form>

          {status === 'VALID' && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 flex items-start animate-fade-in">
              <CheckCircle className="h-10 w-10 text-green-600 mr-4 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-green-800">Documento Autêntico</h3>
                <div className="mt-2 text-sm text-green-700 space-y-1">
                  <p><span className="font-bold">Status:</span> Válido e Ativo</p>
                  <p><span className="font-bold">Emissor:</span> Dr. Alberto Tradutor (Matrícula 1234)</p>
                  <p><span className="font-bold">Data de Emissão:</span> {new Date().toLocaleDateString()}</p>
                  <p><span className="font-bold">Tipo:</span> Tradução Juramentada (Português/Inglês)</p>
                </div>
              </div>
            </div>
          )}

          {status === 'INVALID' && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex items-start animate-fade-in">
              <XCircle className="h-10 w-10 text-red-600 mr-4 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg text-red-800">Código Não Encontrado</h3>
                <p className="mt-2 text-sm text-red-700">
                  O código informado não corresponde a um documento válido em nossa base de dados. Verifique a digitação ou entre em contato com o suporte.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ValidateSealView;