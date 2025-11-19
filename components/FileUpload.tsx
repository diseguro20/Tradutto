import React, { useRef, useState } from 'react';
import { UploadCloud, FileText, Image as ImageIcon, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndPassFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files.length > 0) {
      validateAndPassFile(e.target.files[0]);
    }
  };

  const validateAndPassFile = (file: File) => {
    // 1. Check Type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf', 'text/plain'];
    if (!validTypes.includes(file.type)) {
      setError('Formato inválido. Aceitamos apenas JPG, PNG, PDF ou TXT.');
      return;
    }

    // 2. Check Size (Max 10MB to prevent browser memory issues with Base64)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      setError('O arquivo é muito grande. O limite máximo é 10MB.');
      return;
    }

    // Pass file
    onFileSelect(file);
  };

  return (
    <div className="flex flex-col items-center">
      <div 
        className={`w-full border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-300 bg-white relative overflow-hidden
          ${isDragging ? 'border-gold-500 bg-orange-50 scale-[1.02]' : 'border-gray-300 hover:border-navy-800'}
          ${error ? 'border-red-300 bg-red-50' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept=".jpg,.jpeg,.png,.webp,.pdf,.txt" 
          onChange={handleFileInput}
        />
        
        <div className="flex flex-col items-center justify-center space-y-4 relative z-10">
          <div className={`p-4 rounded-full transition-colors ${error ? 'bg-red-100' : 'bg-navy-50'}`}>
            {error ? (
               <AlertCircle className="h-10 w-10 text-red-500" />
            ) : (
               <UploadCloud className={`h-10 w-10 ${isDragging ? 'text-gold-600' : 'text-navy-800'}`} />
            )}
          </div>
          
          <div>
            <h3 className={`text-lg font-semibold ${error ? 'text-red-700' : 'text-gray-800'}`}>
              {error ? error : 'Arraste seu documento ou clique para buscar'}
            </h3>
            {!error && (
              <p className="text-sm text-gray-500 mt-1">Processamento via IA: Foto (JPG/PNG), PDF e Texto (TXT)</p>
            )}
          </div>

          {!error && (
            <div className="flex space-x-3 text-gray-400 bg-gray-50 px-4 py-2 rounded-full text-xs font-medium">
              <span className="flex items-center"><ImageIcon className="h-3 w-3 mr-1"/> Fotos</span>
              <span className="w-px h-3 bg-gray-300"></span>
              <span className="flex items-center"><FileText className="h-3 w-3 mr-1"/> PDF/Docs</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FileUpload;