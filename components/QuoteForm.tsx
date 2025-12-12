import React, { useState, useEffect } from 'react';
import { ServiceCategory, QuoteRequest } from '../types';
import { CATEGORIES_DATA } from '../constants';
import { CheckCircle, MessageCircle, ArrowLeft } from 'lucide-react';

interface QuoteFormProps {
  initialCategory?: ServiceCategory | null;
  onSuccess: () => void;
  onCancel: () => void;
  onSaveLead: (data: QuoteRequest) => void;
}

const QuoteForm: React.FC<QuoteFormProps> = ({ initialCategory, onSuccess, onCancel, onSaveLead }) => {
  const [formData, setFormData] = useState<QuoteRequest>({
    clientName: '',
    phone: '',
    email: '',
    serviceCategory: initialCategory || '',
    description: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof QuoteRequest, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update category if prop changes
  useEffect(() => {
    if (initialCategory) {
      setFormData(prev => ({ ...prev, serviceCategory: initialCategory }));
      // Clear error for serviceCategory if it was pre-selected
      setErrors(prev => ({ ...prev, serviceCategory: '' }));
    }
  }, [initialCategory]);

  const validateField = (name: string, value: string): string => {
    if (name === 'email') return ''; // Email não é obrigatório neste fluxo
    if (!value || (typeof value === 'string' && !value.trim())) {
      return 'Este campo é obrigatório.';
    }
    return '';
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error immediately when user starts typing
    if (errors[name as keyof QuoteRequest]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const errorMsg = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: Partial<Record<keyof QuoteRequest, string>> = {};
    let hasError = false;

    // Fields to validate
    const requiredFields: (keyof QuoteRequest)[] = ['clientName', 'phone', 'serviceCategory', 'description'];

    requiredFields.forEach(field => {
      const errorMsg = validateField(field, formData[field] as string);
      if (errorMsg) {
        newErrors[field] = errorMsg;
        hasError = true;
      }
    });

    setErrors(newErrors);

    if (hasError) {
      return;
    }

    setIsSubmitting(true);

    // --- ENVIAR PARA WHATSAPP ---
    const agencyPhone = "5535997355518";
    
    // Formata a mensagem com os detalhes do pedido
    const whatsappMessage = encodeURIComponent(
      `*🚧 Novo Pedido de Orçamento - ConstruMaster*\n\n` +
      `*👤 Nome:* ${formData.clientName}\n` +
      `*📱 Telefone:* ${formData.phone}\n` +
      `*📧 Email:* ${formData.email || 'Não informado'}\n` +
      `*🛠 Serviço:* ${formData.serviceCategory}\n` +
      `*📝 Descrição:* ${formData.description}`
    );

    // Abre o WhatsApp
    window.open(`https://wa.me/${agencyPhone}?text=${whatsappMessage}`, '_blank');

    // Salva internamente e finaliza
    setTimeout(() => {
      onSaveLead(formData); 
      setIsSubmitting(false);
      onSuccess();
    }, 1000);
  };

  // Mobile optimization: use text-base (16px) to prevent iOS zoom
  const getInputClass = (fieldName: keyof QuoteRequest) => {
    const baseClass = "w-full border rounded-xl p-4 outline-none transition-all duration-200 text-base shadow-sm";
    return errors[fieldName] 
      ? `${baseClass} border-red-300 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200` 
      : `${baseClass} border-gray-200 bg-gray-50 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 hover:border-amber-300`;
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        
        {/* Header Visual */}
        <div className="bg-slate-900 p-6 md:p-8 text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-16 -mt-16 animate-pulse"></div>
           <button 
            onClick={onCancel} 
            className="absolute top-6 left-6 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
           >
             <ArrowLeft className="h-5 w-5 text-white" />
           </button>
           
           <div className="relative z-10 text-center mt-8">
             <h2 className="text-2xl md:text-3xl font-bold mb-2 tracking-tight">Solicite Orçamento</h2>
             <p className="text-slate-300 max-w-lg mx-auto text-sm md:text-base">
               Preencha os dados e fale direto no WhatsApp da agência.
             </p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Seu Nome *</label>
              <input
                type="text"
                name="clientName"
                value={formData.clientName}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClass('clientName')}
                placeholder="Ex: João da Silva"
              />
              {errors.clientName && (
                <p className="text-xs text-red-500 font-medium ml-1 bg-red-50 p-1 rounded inline-block">{errors.clientName}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">WhatsApp *</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                className={getInputClass('phone')}
                placeholder="(35) 99999-9999"
              />
              {errors.phone && (
                <p className="text-xs text-red-500 font-medium ml-1 bg-red-50 p-1 rounded inline-block">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Email (Opcional)</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl p-4 outline-none transition-all duration-200 text-base shadow-sm focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 hover:border-amber-300"
              placeholder="joao@email.com"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Tipo de Serviço *</label>
            <div className="relative">
              <select
                name="serviceCategory"
                value={formData.serviceCategory}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${getInputClass('serviceCategory')} appearance-none cursor-pointer bg-white`}
              >
                <option value="">Selecione uma categoria...</option>
                {CATEGORIES_DATA.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.id}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
            {errors.serviceCategory && (
              <p className="text-xs text-red-500 font-medium ml-1 bg-red-50 p-1 rounded inline-block">{errors.serviceCategory}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Descrição do Pedido *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              onBlur={handleBlur}
              rows={4}
              className={getInputClass('description')}
              placeholder="Descreva o que você precisa..."
            />
            {errors.description && (
              <p className="text-xs text-red-500 font-medium ml-1 bg-red-50 p-1 rounded inline-block">{errors.description}</p>
            )}
          </div>

          <div className="pt-6 border-t border-gray-100">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-green-600 rounded-xl text-white font-bold text-lg hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/30 transition-all shadow-lg hover:shadow-green-500/40 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform active:scale-[0.98]"
            >
              {isSubmitting ? 'Abrindo WhatsApp...' : <><MessageCircle className="h-6 w-6" /> Enviar no WhatsApp</>}
            </button>
            <button 
              type="button" 
              onClick={onCancel}
              className="w-full mt-3 py-3 text-gray-500 font-medium hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuoteForm;