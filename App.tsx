import React, { useState } from 'react';
import Navbar from './components/Navbar';
import FileUpload from './components/FileUpload';
import TranslationView from './components/TranslationView';
import ServicesView from './components/ServicesView';
import ValidateSealView from './components/ValidateSealView';
import ClientAreaView from './components/ClientAreaView';
import { DocumentData, TranslationStatus, Language } from './types';
import { translateDocument } from './services/geminiService';
import { backendCalculateQuote } from './services/mockBackend';
import { CheckCircle, Lock, ChevronRight, Clock, Globe2, BadgeCheck, MessageCircle } from 'lucide-react';

type Page = 'home' | 'services' | 'validate' | 'client';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentDoc, setCurrentDoc] = useState<DocumentData | null>(null);
  const [selectedLang, setSelectedLang] = useState<Language>(Language.PORTUGUESE);
  
  const readFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      if (file.type === 'text/plain') {
        reader.readAsText(file);
      } else {
        reader.readAsDataURL(file);
      }

      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const handleFileSelect = async (file: File) => {
    const fileData = await readFile(file);
    
    const newDoc: DocumentData = {
      id: Date.now().toString(),
      fileName: file.name,
      fileType: file.type,
      // Create preview URL only for images; others get null (handled in view)
      previewUrl: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      fileData: fileData,
      targetLanguage: selectedLang,
      status: TranslationStatus.UPLOADING,
      timestamp: Date.now()
    };
    setCurrentDoc(newDoc);
    
    // Start the flow
    processAnalysis(newDoc);
  };

  // Step 1: AI Analysis & Backend Quote
  const processAnalysis = async (doc: DocumentData) => {
    if (!doc.fileData) return;

    setCurrentDoc(prev => prev ? { ...prev, status: TranslationStatus.ANALYZING } : null);

    try {
      // 1. Get AI Translation (Internal use for char counting & quote preview)
      const translatedText = await translateDocument(doc.fileData, doc.fileType, doc.targetLanguage);
      
      // 2. Get Backend Quote based on text volume
      const { price, days } = await backendCalculateQuote(translatedText.length);

      setCurrentDoc(prev => prev ? {
        ...prev,
        status: TranslationStatus.QUOTING,
        translatedText: translatedText,
        charCount: translatedText.length,
        price: price,
        estimatedDays: days
      } : null);

    } catch (error) {
      console.error(error);
      setCurrentDoc(prev => prev ? { ...prev, status: TranslationStatus.ERROR, translatedText: "Erro ao analisar documento." } : null);
      alert("Ocorreu um erro ao processar seu orçamento. Tente novamente.");
    }
  };

  // Step 2: User clicks "Simular Oficialização"
  const handleSimulate = async () => {
    if (!currentDoc) return;

    // Briefly show processing state to simulate stamp application
    setCurrentDoc(prev => prev ? { ...prev, status: TranslationStatus.PAYMENT_PROCESSING } : null);

    setTimeout(() => {
      setCurrentDoc(prev => prev ? { 
        ...prev, 
        status: TranslationStatus.COMPLETED,
        orderNumber: `SIM-${Math.floor(Math.random() * 10000)}`
      } : null);
    }, 2000);
  };

  const handleReset = () => {
    setCurrentDoc(null);
  };

  // Navigation handler
  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'home') {
      // Keep doc state if moving away? Maybe yes, but typically better to keep it fresh.
      // For now, we keep state so user doesn't lose progress if they tab back.
    }
  };

  const renderHome = () => {
    if (!currentDoc) {
      return (
        // Landing / Upload State
        <div className="max-w-5xl mx-auto animate-fade-in">
          <div className="text-center mb-16">
            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Cartório Digital 4.0
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-navy-900 mb-6 mt-4">
              Tradução Juramentada<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-gold-700">Oficial e Inteligente</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Receba uma simulação completa em segundos. Nossa IA analisa seu documento e gera uma prévia fiel. Finalize o pedido com um clique via WhatsApp.
            </p>
          </div>

          {/* Pricing Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
              <div className="h-12 w-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-navy-900 mb-2">Certificação Oficial</h3>
              <p className="text-gray-500 mb-4 text-sm">Simulação imediata com carimbos e layout oficial. Validade garantida após contratação.</p>
              <div className="text-navy-900 font-bold">R$ 100,00 <span className="text-xs font-normal text-gray-500">/ 1000 caracteres</span></div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
               <div className="h-12 w-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-navy-900 mb-2">Prazo Ágil</h3>
              <p className="text-gray-500 mb-4 text-sm">Entregas padrão em até 3 dias úteis. Urgência disponível via WhatsApp.</p>
              <div className="text-green-700 font-bold text-sm flex items-center"><CheckCircle className="h-4 w-4 mr-1"/> Garantia de Prazo</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
               <div className="h-12 w-12 bg-purple-50 rounded-xl flex items-center justify-center text-purple-600 mb-4">
                <Lock className="h-6 w-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-navy-900 mb-2">Segurança Jurídica</h3>
              <p className="text-gray-500 mb-4 text-sm">Documentos aceitos em órgãos públicos, universidades e consulados.</p>
              <div className="text-purple-700 font-bold text-sm">Hash SHA-256</div>
            </div>
          </div>

          {/* Upload Section */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-200 relative">
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-navy-900 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
              Faça sua Simulação Grátis
            </div>

            <div className="mb-8 mt-4">
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">
                <Globe2 className="inline h-4 w-4 mr-1 text-gold-500"/> Para qual idioma deseja traduzir?
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {Object.values(Language).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setSelectedLang(lang)}
                    className={`px-2 py-3 rounded-xl text-sm font-medium border transition-all duration-200
                      ${selectedLang === lang 
                        ? 'bg-navy-900 text-white border-navy-900 shadow-lg transform -translate-y-1' 
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-white hover:border-gold-400'}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <FileUpload onFileSelect={handleFileSelect} />
            
            <div className="mt-6 flex items-center justify-center space-x-6 text-gray-400 text-xs">
               <span className="flex items-center"><Lock className="h-3 w-3 mr-1"/> Criptografia SSL</span>
               <span className="flex items-center"><BadgeCheck className="h-3 w-3 mr-1"/> Profissionais Verificados</span>
            </div>
          </div>
        </div>
      );
    }

    return (
      // Quote & Processing Flow
      <div className="max-w-7xl mx-auto animate-fade-in">
        <div className="mb-8 flex items-center justify-between">
          <button onClick={handleReset} className="group flex items-center space-x-2 text-sm text-gray-500 hover:text-navy-900 transition">
            <div className="bg-white p-1 rounded border group-hover:border-navy-900">
               <ChevronRight className="h-4 w-4 transform rotate-180" />
            </div>
            <span>Voltar para Início</span>
          </button>
          
          {currentDoc.status === TranslationStatus.COMPLETED && (
             <div className="flex items-center text-sm text-gray-500 bg-white px-4 py-2 rounded-lg shadow-sm">
                <MessageCircle className="h-4 w-4 mr-2 text-green-600" />
                <span>Encomenda via WhatsApp</span>
             </div>
          )}
        </div>
        
        <TranslationView 
          doc={currentDoc} 
          onPurchase={handleSimulate} 
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-gray-50">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-grow px-4 sm:px-6 lg:px-8 py-10">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'services' && <ServicesView onCtaClick={() => handleNavigate('home')} />}
        {currentPage === 'validate' && <ValidateSealView />}
        {currentPage === 'client' && <ClientAreaView />}
      </main>

      <footer className="bg-navy-900 text-white mt-auto py-12 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="font-serif font-bold text-2xl mb-4 cursor-pointer" onClick={() => setCurrentPage('home')}>
              JuraTranslate <span className="text-gold-500">AI</span>
            </p>
            <p className="text-gray-400 text-sm">Plataforma líder em simulação de traduções juramentadas.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-200 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Termos de Uso</li>
              <li>Política de Privacidade</li>
              <li>Regulamentação</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-200 mb-4">Contato</h4>
            <p className="text-gray-400 text-sm">suporte@juratranslate.com.br</p>
            <p className="text-gray-400 text-sm">+55 11 99999-9999</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;