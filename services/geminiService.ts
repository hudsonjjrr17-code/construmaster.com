import { GoogleGenAI } from "@google/genai";

// --- CONFIGURAÇÃO DA CHAVE DE API ---
// A chave foi salva diretamente aqui para facilitar o uso.
// Nota: Em produção profissional, evite expor chaves no frontend.
const FIXED_API_KEY = "AIzaSyB3KyJZU2zgL9SSIk7b9SBzvsaLJlTdpKw"; 

let aiInstance: GoogleGenAI | null = null;

// Inicializa a instância automaticamente com a chave fixa
if (FIXED_API_KEY) {
  aiInstance = new GoogleGenAI({ apiKey: FIXED_API_KEY });
}

export const setRuntimeApiKey = (key: string) => {
  // Mantemos a função para compatibilidade, mas ela sobrescreve a fixa se usada
  aiInstance = new GoogleGenAI({ apiKey: key });
};

const getAiClient = () => {
  if (aiInstance) return aiInstance;
  
  // Fallback para variáveis de ambiente se a fixa falhar
  const envKey = process.env.API_KEY;
  if (envKey) {
    aiInstance = new GoogleGenAI({ apiKey: envKey });
    return aiInstance;
  }

  return null;
};

export const streamConstructionAdvice = async function* (userQuery: string) {
  const ai = getAiClient();

  // Fallback: Se não houver chave API (o que não deve acontecer com a FIXED_KEY)
  if (!ai) {
    const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    yield "⚠️ **Erro de Configuração**\n\n";
    await delay(200);
    yield "A chave de API não foi detectada no sistema interno.";
    return;
  }

  try {
    const model = ai.models;
    const responseStream = await model.generateContentStream({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: `Você é o "Consultor Virtual ConstruMaster", um especialista sênior em construção civil, engenharia e arquitetura no Brasil.
        
        Seu objetivo é:
        1. Ajudar clientes leigos a entenderem suas necessidades de obra (pintura, fundação, elétrica, etc.).
        2. Explicar materiais necessários e etapas básicas de processos construtivos.
        3. SEMPRE sugerir que o usuário solicite um orçamento profissional na plataforma "ConstruMaster" para ter precisão e segurança.
        
        Regras:
        - Seja educado, profissional e prático.
        - Use formatação simples (bullet points) para listas de materiais.
        - Não dê estimativas de preço (R$) exatas, pois varia muito, mas pode falar sobre "custo-benefício".
        - Ao final, encoraje o usuário a clicar em "Solicitar Orçamento".
        `,
      }
    });

    for await (const chunk of responseStream) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error("Error calling Gemini:", error);
    yield "Desculpe, estou verificando os manuais de construção... (Erro de conexão, tente novamente em instantes).";
  }
};