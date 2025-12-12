import React, { useState, useRef, useEffect } from 'react';
import { streamConstructionAdvice } from '../services/geminiService';
import { Bot, Send, Loader2, Sparkles, X, User } from 'lucide-react';

interface AIConsultantProps {
  onClose?: () => void;
}

const AIConsultant: React.FC<AIConsultantProps> = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', content: string}[]>([]);
  const [currentResponse, setCurrentResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const responseEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    responseEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentResponse]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMessage = query;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setQuery('');
    setIsLoading(true);
    setCurrentResponse('');

    try {
      const stream = streamConstructionAdvice(userMessage);
      
      let fullResponse = "";
      for await (const chunk of stream) {
        fullResponse += chunk;
        setCurrentResponse(prev => prev + chunk);
      }
      
      setMessages(prev => [...prev, { role: 'bot', content: fullResponse }]);
      setCurrentResponse('');
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', content: "Desculpe, tive um problema ao processar sua pergunta. Tente novamente." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden border border-gray-200 relative">
      
      {/* Header */}
      <div className="bg-slate-900 p-4 text-white flex justify-between items-center shadow-md z-10">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 p-1.5 rounded-lg shadow-lg shadow-amber-500/20">
             <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight">Consultor IA</h3>
            <p className="text-xs text-slate-400">Especialista ConstruMaster</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {/* Botão de chave removido para ocultar a configuração */}
          {onClose && (
            <button onClick={onClose} className="text-gray-400 hover:text-white bg-white/10 p-1.5 rounded-full transition-colors ml-1">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4 scroll-smooth">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 opacity-60">
            <div className="bg-amber-100 p-4 rounded-full mb-4">
              <Bot className="h-8 w-8 text-amber-600" />
            </div>
            <h4 className="font-bold text-gray-700">Como posso ajudar?</h4>
            <p className="text-xs text-gray-500 mt-2 max-w-[200px]">
              Tire dúvidas sobre materiais, etapas da obra ou qual profissional contratar.
            </p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[85%] sm:max-w-[75%] gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-slate-200' : 'bg-amber-100'}`}>
                {msg.role === 'user' ? <User className="h-4 w-4 text-slate-600" /> : <Bot className="h-4 w-4 text-amber-600" />}
              </div>
              <div className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-slate-800 text-white rounded-tr-none' 
                  : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
              }`}>
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          </div>
        ))}

        {/* Stream Response */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex max-w-[85%] gap-2">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                <Bot className="h-4 w-4 text-amber-600" />
              </div>
              <div className="bg-white text-gray-700 border border-gray-100 p-3 rounded-2xl rounded-tl-none text-sm shadow-sm">
                {currentResponse ? (
                  <div className="whitespace-pre-wrap">{currentResponse}</div>
                ) : (
                  <div className="flex gap-1 items-center h-5">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        <div ref={responseEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200 bg-white">
        <div className="relative flex items-center gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite sua dúvida..."
            className="flex-1 px-4 py-3 bg-gray-100 border-transparent rounded-full text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all pr-12"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 p-2 bg-amber-500 text-white rounded-full hover:bg-amber-600 disabled:opacity-50 disabled:bg-gray-300 transition-colors shadow-md"
          >
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 ml-0.5" />}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AIConsultant;