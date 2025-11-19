import React from 'react';
import ReactMarkdown from 'react-markdown';
import { DocumentData, TranslationStatus } from '../types';
import { Loader2, FileText, Calendar, Type, ShieldCheck, PenTool, ChevronRight, FileType, CheckCircle, MessageCircle, Lock } from 'lucide-react';

interface TranslationViewProps {
  doc: DocumentData;
  onPurchase: () => void;
}

const TranslationView: React.FC<TranslationViewProps> = ({ doc, onPurchase }) => {
  const isAnalyzing = doc.status === TranslationStatus.ANALYZING;
  const isQuoting = doc.status === TranslationStatus.QUOTING;
  const isProcessing = doc.status === TranslationStatus.PAYMENT_PROCESSING;
  const isCompleted = doc.status === TranslationStatus.COMPLETED;

  // Currency formatter
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const handleWhatsAppClick = () => {
    const message = `Olá! Fiz uma simulação no JuraTranslate AI.\n\n📄 *Documento:* ${doc.fileName}\n💰 *Orçamento Estimado:* ${formatCurrency(doc.price || 0)}\n📝 *Caracteres:* ${doc.charCount}\n\nGostaria de oficializar e receber a versão juramentada com assinatura digital.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5511999999999?text=${encodedMessage}`, '_blank');
  };

  // This component renders the Official Sworn Document Look
  const OfficialDocumentWrapper: React.FC<{ isPreview?: boolean }> = ({ isPreview }) => (
    <div className="bg-white flex flex-col h-full shadow-2xl paper-shadow relative overflow-hidden rounded-sm border border-gray-200">
       {/* Official Header */}
       <div className={`p-8 border-b-4 flex justify-between items-start ${isPreview ? 'bg-gray-50 border-gray-300' : 'bg-slate-50 border-navy-900'}`}>
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-full ${isPreview ? 'bg-gray-400' : 'bg-navy-900'} text-white transition-colors duration-500`}>
              {isPreview ? <FileText className="h-8 w-8" /> : <ShieldCheck className="h-8 w-8" />}
            </div>
            <div>
              <h1 className={`font-serif font-bold text-xl uppercase tracking-widest ${isPreview ? 'text-gray-500' : 'text-navy-900'}`}>
                {isPreview ? 'Prévia de Tradução' : 'Tradução Juramentada'}
              </h1>
              <p className="text-xs font-bold text-gold-600 uppercase">
                {isPreview ? 'Automated Draft Preview' : 'Sworn Translation / Traducción Jurada'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className={`border px-3 py-1 text-xs font-mono font-bold inline-block mb-1 ${isPreview ? 'border-gray-400 text-gray-400' : 'border-navy-900 text-navy-900'}`}>
              {isPreview ? 'RASCUNHO' : `SIMULAÇÃO: ${doc.orderNumber || 'PREVIEW'}`}
            </div>
            {!isPreview && (
              <p className="text-[10px] text-gray-500 uppercase">Livro: B-2024 | Folha: {Math.floor(Math.random() * 500) + 100}</p>
            )}
          </div>
       </div>

       {/* Watermark */}
       <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
          {isPreview ? (
             <div className="transform -rotate-45 text-gray-100 text-6xl md:text-8xl font-black uppercase opacity-50 select-none whitespace-nowrap">
               SEM VALOR LEGAL<br/>RASCUNHO PRÉVIA
             </div>
          ) : (
             <div className="flex flex-col items-center justify-center opacity-10">
                <ShieldCheck className="h-96 w-96 text-navy-900" />
                <div className="text-4xl font-black uppercase mt-4 transform -rotate-12 border-4 border-navy-900 p-4 rounded-xl">
                  Simulação Digital
                </div>
             </div>
          )}
       </div>

       {/* Content */}
       <div className="p-12 flex-grow font-serif text-gray-900 text-sm leading-relaxed overflow-y-auto relative z-10">
         <div className="prose prose-sm max-w-none prose-headings:font-serif prose-headings:text-navy-900 prose-p:text-justify select-none">
           <ReactMarkdown>{doc.translatedText || ''}</ReactMarkdown>
         </div>

         {/* Official Footer & Signature (Hidden in Preview) */}
         {!isPreview ? (
           <div className="mt-16 pt-8 border-t-2 border-navy-900 animate-fade-in">
             <p className="text-justify text-xs mb-8 italic text-gray-600">
               Certifico que a presente tradução, contendo {doc.charCount} caracteres, é fiel e conforme ao documento original em {doc.targetLanguage} que me foi apresentado, do que dou fé.
               <br/>I hereby certify that this translation is a true and complete representation of the original document.
             </p>

             <div className="flex flex-col md:flex-row justify-between items-end">
                {/* Digital Validation */}
                <div className="mb-6 md:mb-0 opacity-50 grayscale">
                   <div className="bg-gray-100 p-3 inline-block rounded border border-gray-300">
                     <div className="h-16 w-16 bg-white flex items-center justify-center">
                        <div className="grid grid-cols-4 gap-1 p-1">
                          {[...Array(16)].map((_,i) => <div key={i} className={`h-2 w-2 ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`}></div>)}
                        </div>
                     </div>
                   </div>
                   <p className="text-[9px] text-gray-500 mt-1 w-32">QR Code Inativo (Simulação)</p>
                </div>

                {/* Seal & Signature */}
                <div className="relative text-center pl-12">
                   {/* Wax Seal */}
                   <div className="absolute -top-12 left-0 opacity-90 animate-bounce-subtle">
                      <div className="w-24 h-24 rounded-full bg-red-800 shadow-lg border-4 border-red-900 flex items-center justify-center">
                         <div className="w-20 h-20 rounded-full border border-red-200/30 flex items-center justify-center">
                            <ShieldCheck className="text-red-950 h-10 w-10 drop-shadow-md" />
                         </div>
                      </div>
                   </div>

                   <div className="font-script text-3xl text-blue-900 mb-2 rotate-[-2deg] transform origin-bottom-left" style={{fontFamily: 'cursive'}}>
                     Dr. Alberto Tradutor
                   </div>
                   <div className="h-px w-48 bg-navy-900 mb-2"></div>
                   <p className="font-bold text-xs text-navy-900 uppercase">Alberto da Silva</p>
                   <p className="text-[10px] text-gray-600 uppercase">Tradutor Público Juramentado<br/>JUCESP Nº 1234</p>
                </div>
             </div>
           </div>
         ) : (
           <div className="mt-16 pt-8 border-t-2 border-dashed border-gray-300 opacity-50">
             <p className="text-center text-xs text-gray-400 uppercase font-bold">
                Área reservada para assinatura e selo digital<br/>
                (Disponível na versão final)
             </p>
           </div>
         )}
       </div>

       <div className={`text-white p-2 text-center text-[10px] uppercase tracking-widest z-20 relative ${isPreview ? 'bg-gray-400' : 'bg-navy-900'}`}>
         {isPreview ? 'Rascunho - Sem Valor Legal' : 'Simulação Visual - Para Documento Válido, Encomende Abaixo'}
       </div>
    </div>
  );

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left Column: Original Document */}
      <div className="lg:col-span-5 flex flex-col space-y-4 h-fit lg:sticky lg:top-24">
        <div className="bg-white p-4 rounded-t-xl shadow-sm border-b-2 border-navy-100 flex justify-between items-center">
          <h3 className="font-serif font-bold text-navy-900 flex items-center">
            <FileText className="h-4 w-4 mr-2 text-gray-500"/>
            Documento Original
          </h3>
          <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded text-gray-600 truncate max-w-[150px]">
            {doc.fileName}
          </span>
        </div>
        <div className="bg-gray-900 rounded-xl p-6 min-h-[400px] max-h-[80vh] overflow-y-auto flex items-start justify-center shadow-inner relative group">
          {doc.previewUrl ? (
            <img 
              src={doc.previewUrl} 
              alt="Original" 
              className="w-full object-contain shadow-2xl" 
            />
          ) : doc.fileType === 'text/plain' ? (
             <div className="bg-white w-full p-6 rounded shadow text-xs font-mono text-gray-800 whitespace-pre-wrap">
                {doc.fileData}
             </div>
          ) : (
            <div className="text-gray-500 flex flex-col items-center mt-20">
              <FileType className="h-16 w-16 mb-4 opacity-50" />
              <p>Visualização de Arquivo</p>
              <p className="text-xs">{doc.fileType}</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Interaction Area */}
      <div className="lg:col-span-7 flex flex-col h-full relative">
        
        {/* STATE: ANALYZING */}
        {isAnalyzing && (
          <div className="flex-grow bg-white rounded-xl shadow-lg p-12 flex flex-col items-center justify-center text-center min-h-[600px]">
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-gold-400 rounded-full opacity-20 animate-ping"></div>
              <Loader2 className="h-16 w-16 text-gold-500 animate-spin relative z-10" />
            </div>
            <h3 className="text-2xl font-bold text-navy-900 mb-2">Traduzindo com IA...</h3>
            <p className="text-gray-500 max-w-md">
              Analisando laudas e terminologias jurídicas...
            </p>
          </div>
        )}

        {/* STATE: QUOTING (Draft) */}
        {isQuoting && (
          <div className="flex flex-col relative">
            <div className="sticky top-4 z-30 mb-6">
              <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border-t-4 border-gold-500 p-6 ring-1 ring-black/5">
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                   <div>
                     <div className="flex items-center space-x-2 mb-1">
                        <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase flex items-center">
                          <Lock className="h-3 w-3 mr-1"/> Orçamento Gerado
                        </span>
                     </div>
                     <h2 className="text-xl font-serif font-bold text-navy-900">Prévia Disponível</h2>
                     <p className="text-xs text-gray-500">Confira o conteúdo abaixo.</p>
                   </div>
                   
                   <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-[10px] text-gray-500 uppercase font-bold">Valor Estimado</p>
                        <div className="text-3xl font-bold text-navy-900">{formatCurrency(doc.price || 0)}</div>
                      </div>
                      <button 
                        onClick={onPurchase}
                        className="bg-navy-900 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-navy-800 hover:scale-105 transition-all flex items-center"
                      >
                        <span>Simular Oficialização</span>
                        <ChevronRight className="h-4 w-4 ml-2" />
                      </button>
                   </div>
                 </div>
                 
                 <div className="mt-4 pt-4 border-t border-gray-100 flex space-x-6 text-xs text-gray-600">
                    <span className="flex items-center"><Type className="h-3 w-3 mr-1"/> {doc.charCount?.toLocaleString()} caracteres</span>
                    <span className="flex items-center"><Calendar className="h-3 w-3 mr-1"/> Entrega em {doc.estimatedDays} dias</span>
                 </div>
              </div>
            </div>

            <div className="relative min-h-[600px] opacity-90">
               <OfficialDocumentWrapper isPreview={true} />
            </div>
          </div>
        )}

        {/* STATE: PROCESSING (Creating Simulation) */}
        {isProcessing && (
          <div className="flex-grow bg-white rounded-xl shadow-lg p-12 flex flex-col items-center justify-center text-center min-h-[600px]">
             <div className="mb-6 relative">
               <div className="absolute inset-0 bg-navy-100 rounded-full animate-ping"></div>
               <PenTool className="h-16 w-16 text-navy-900 relative z-10 animate-bounce" />
             </div>
             <h3 className="text-2xl font-bold text-navy-900 mb-2">Aplicando Carimbos e Assinaturas</h3>
             <p className="text-gray-500">Gerando simulação visual do documento oficial...</p>
          </div>
        )}

        {/* STATE: COMPLETED (Simulation Ready - CTA WhatsApp) */}
        {isCompleted && (
           <div className="h-full relative">
             
             {/* WhatsApp Call To Action Banner - Sticky */}
             <div className="sticky top-4 z-40 mb-8">
               <div className="bg-green-600 rounded-xl shadow-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between border-2 border-green-400 animate-pulse-subtle">
                  <div className="flex items-center mb-4 md:mb-0">
                     <div className="bg-white p-3 rounded-full mr-4">
                        <MessageCircle className="h-8 w-8 text-green-600" />
                     </div>
                     <div>
                        <h3 className="font-bold text-xl">Simulação Pronta!</h3>
                        <p className="text-green-100 text-sm max-w-md leading-tight mt-1">
                           Para obter o documento válido juridicamente (ICP-Brasil), finalize seu pedido pelo WhatsApp.
                        </p>
                     </div>
                  </div>
                  <button 
                     onClick={handleWhatsAppClick}
                     className="bg-white text-green-700 hover:bg-gray-100 px-6 py-3 rounded-full font-bold shadow-lg transition-all transform hover:scale-105 flex items-center whitespace-nowrap"
                  >
                     <MessageCircle className="h-5 w-5 mr-2" />
                     Encomendar Agora
                  </button>
               </div>
             </div>

             <div className="opacity-90 pointer-events-none select-none">
                <OfficialDocumentWrapper isPreview={false} />
             </div>
           </div>
        )}

      </div>
    </div>
  );
};

export default TranslationView;