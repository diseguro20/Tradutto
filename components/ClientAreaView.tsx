import React, { useState } from 'react';
import { User, Lock, ArrowRight, AlertCircle } from 'lucide-react';

const ClientAreaView: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate login request
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
    }, 1500);
  };

  if (isLoggedIn) {
    return (
      <div className="max-w-4xl mx-auto animate-fade-in">
        <div className="bg-white rounded-2xl shadow-xl border-t-4 border-gold-500 p-8">
           <div className="flex justify-between items-center mb-8 border-b pb-4">
              <div>
                <h2 className="text-2xl font-serif font-bold text-navy-900">Olá, Cliente</h2>
                <p className="text-gray-500 text-sm">Bem-vindo ao seu painel corporativo.</p>
              </div>
              <button 
                onClick={() => setIsLoggedIn(false)}
                className="text-sm text-red-500 hover:underline font-medium"
              >
                Sair
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                 <h3 className="text-blue-800 font-bold text-lg">0</h3>
                 <p className="text-blue-600 text-sm">Pedidos em Andamento</p>
              </div>
              <div className="bg-green-50 p-6 rounded-xl border border-green-100">
                 <h3 className="text-green-800 font-bold text-lg">0</h3>
                 <p className="text-green-600 text-sm">Traduções Concluídas</p>
              </div>
              <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
                 <h3 className="text-purple-800 font-bold text-lg">R$ 0,00</h3>
                 <p className="text-purple-600 text-sm">Crédito Disponível</p>
              </div>
           </div>

           <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500">Você ainda não possui pedidos recentes.</p>
              <button className="mt-4 text-gold-600 font-bold hover:text-gold-700">
                 Iniciar Nova Tradução
              </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-serif font-bold text-navy-900">Acesso ao Cliente</h2>
            <p className="text-gray-500 mt-2 text-sm">Gerencie seus documentos e pedidos.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-2">E-mail</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="email" 
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-gold-500 focus:border-gold-500 sm:text-sm" 
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Senha</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input 
                  type="password" 
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-gold-500 focus:border-gold-500 sm:text-sm" 
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input type="checkbox" className="h-4 w-4 text-gold-600 focus:ring-gold-500 border-gray-300 rounded" />
                <span className="ml-2 text-gray-600">Lembrar-me</span>
              </label>
              <a href="#" className="font-medium text-gold-600 hover:text-gold-500">Esqueceu a senha?</a>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-navy-900 hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-900 transition-all ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Autenticando...' : 'Entrar na Plataforma'}
              {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
            </button>
          </form>
          
          <div className="mt-6 text-center">
             <p className="text-xs text-gray-400">Ainda não tem conta? <a href="#" className="text-navy-900 font-bold">Cadastre-se</a></p>
          </div>
        </div>
        <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 flex items-center justify-center text-xs text-gray-500">
           <AlertCircle className="h-3 w-3 mr-1" /> Ambiente Seguro e Criptografado
        </div>
      </div>
    </div>
  );
};

export default ClientAreaView;