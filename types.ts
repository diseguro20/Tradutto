export enum TranslationStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING', // AI analyzing text count
  QUOTING = 'QUOTING',     // Showing price to user
  PAYMENT_PROCESSING = 'PAYMENT_PROCESSING',
  COMPLETED = 'COMPLETED', // Final sworn document
  ERROR = 'ERROR'
}

export enum Language {
  PORTUGUESE = 'Português',
  ENGLISH = 'Inglês',
  SPANISH = 'Espanhol',
  FRENCH = 'Francês',
  GERMAN = 'Alemão',
  ITALIAN = 'Italiano'
}

export interface DocumentData {
  id: string;
  fileName: string;
  fileType: string; // The mime type (e.g., 'image/png', 'text/plain')
  previewUrl: string | null; // Null for text files
  
  fileData: string; // Base64 for images/pdf, raw string for text
  
  originalText?: string;
  translatedText?: string;
  targetLanguage: Language;
  status: TranslationStatus;
  timestamp: number;
  
  // Business Data
  charCount?: number;
  price?: number; // In Reais
  estimatedDays?: number;
  orderNumber?: string;
}

export interface ProfessionalProfile {
  name: string;
  registrationNumber: string;
  title: string;
}