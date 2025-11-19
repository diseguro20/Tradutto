import { GoogleGenAI, GenerateContentResponse, HarmCategory, HarmBlockThreshold } from "@google/genai";
import { Language } from "../types";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({ apiKey });
};

/**
 * Translates a document which can be an Image (Base64), PDF (Base64), or Raw Text.
 */
export const translateDocument = async (
  fileData: string,
  mimeType: string,
  targetLanguage: Language
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Optimized prompt for Optical Character Recognition (OCR) + Legal Translation
    const prompt = `
      ATUE COMO UM TRADUTOR PÚBLICO JURAMENTADO EXPERIENTE.
      
      CONTEXTO:
      O usuário forneceu um arquivo (Imagem digitalizada ou PDF) de um documento oficial legal (Certidão, Diploma, Contrato, CNH, RG, etc.).
      
      SUA MISSÃO:
      1. OCR DE ALTA PRECISÃO: Leia e extraia todo o texto visível na imagem, incluindo textos manuscritos, carimbos, selos e notas laterais.
      2. TRADUÇÃO JURAMENTADA: Traduza o texto extraído integralmente para o idioma: ${targetLanguage}.
      
      REGRAS ESTRITAS DE FORMATAÇÃO:
      - Retorne APENAS o conteúdo traduzido em formato Markdown.
      - REPLIQUE A ESTRUTURA VISUAL: Mantenha títulos, parágrafos, listas e tabelas conforme o original.
      - ELEMENTOS GRÁFICOS: Para assinaturas, brasões e carimbos, use descrições entre colchetes em itálico e negrito. 
        Exemplo: *[Brasão da República Federativa do Brasil]* ou *[Assinatura Ilegível do Tabelião]*.
      - TRECHOS ILEGÍVEIS: Se algo estiver impossível de ler, marque como *[Texto Ilegível]*.
      - TOM: Formal, jurídico e direto. Não converse com o usuário.
      
      INICIE A TRADUÇÃO IMEDIATAMENTE ABAIXO:
    `;

    let contents;

    if (mimeType === 'text/plain') {
      // For text files, send directly as text part
      contents = {
        parts: [
          { text: prompt },
          { text: `--- INÍCIO DO DOCUMENTO TEXTO ---\n\n${fileData}\n\n--- FIM DO DOCUMENTO ---` }
        ]
      };
    } else {
      // For Images and PDFs, send as inlineData
      // Clean the base64 string if it contains the data URL prefix
      const cleanBase64 = fileData.includes(',') ? fileData.split(',')[1] : fileData;

      contents = {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanBase64
            }
          },
          {
            text: prompt
          }
        ]
      };
    }

    // Permissive safety settings for legal documents (which may contain crime descriptions, medical terms, etc.)
    const safetySettings = [
        { category: HarmCategory.HARM_CATEGORY_HARASSMENT, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_NONE },
        { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_NONE },
    ];

    // Use low temperature for deterministic, accurate translations
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        safetySettings: safetySettings,
        temperature: 0.2, // Low temperature for precision
        candidateCount: 1,
      }
    });

    if (!response.text) {
        throw new Error("A IA não retornou texto. O documento pode estar em branco ou ilegível.");
    }

    return response.text;
  } catch (error) {
    console.error("Translation Service Error:", error);
    throw new Error("Falha ao processar o documento. Verifique se a imagem está nítida e tente novamente.");
  }
};