import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WorkerProfile, Review } from '../types';
import { Star, MapPin, CheckCircle, ArrowLeft, MessageSquare, User, Calendar, Send } from 'lucide-react';

interface WorkerDetailsProps {
  workers: WorkerProfile[];
  onAddReview: (workerId: string, review: Omit<Review, 'id' | 'date'>) => void;
  onQuoteRequest: (worker: WorkerProfile) => void;
}

const WorkerDetails: React.FC<WorkerDetailsProps> = ({ workers, onAddReview, onQuoteRequest }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const worker = workers.find(w => w.id === id);

  // Form State
  const [newReview, setNewReview] = useState({ clientName: '', rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!worker) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-2xl font-bold text-gray-700">Profissional não encontrado</h2>
        <button onClick={() => navigate('/workers')} className="mt-4 text-amber-500 hover:underline">
          Voltar para lista
        </button>
      </div>
    );
  }

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.clientName || !newReview.comment) return;

    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      onAddReview(worker.id, newReview);
      setNewReview({ clientName: '', rating: 5, comment: '' });
      setIsSubmitting(false);
    }, 600);
  };

  const renderStars = (rating: number, interactive = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${interactive ? 'cursor-pointer' : ''} ${
              star <= rating ? 'text-amber-500 fill-amber-500' : 'text-gray-300'
            }`}
            onClick={() => interactive && setNewReview({ ...newReview, rating: star })}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-600 hover:text-amber-600 mb-6 font-medium transition"
        >
          <ArrowLeft className="h-5 w-5 mr-2" /> Voltar
        </button>

        {/* Profile Header Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 mb-8">
          <div className="md:flex">
            <div className="md:w-1/3 h-64 md:h-auto relative">
              <img 
                src={worker.imageUrl} 
                alt={worker.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:w-2/3 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-amber-600 font-bold tracking-wide uppercase text-sm">
                      {worker.category}
                    </span>
                    <h1 className="text-3xl font-bold text-gray-900 mt-1 mb-2">{worker.name}</h1>
                  </div>
                  <div className="flex items-center bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
                    <Star className="h-5 w-5 text-amber-500 fill-amber-500 mr-1" />
                    <span className="font-bold text-gray-800">{worker.rating.toFixed(1)}</span>
                    <span className="text-gray-500 text-sm ml-1">({worker.completedJobs} obras)</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mt-4 text-lg leading-relaxed">
                  {worker.description}
                </p>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-2">Especialidades:</h3>
                  <div className="flex flex-wrap gap-2">
                    {worker.specialties.map((spec, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-sm font-medium">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center text-green-600 text-sm font-medium">
                  <CheckCircle className="h-5 w-5 mr-2" /> Profissional Verificado
                </div>
                <button
                  onClick={() => onQuoteRequest(worker)}
                  className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-bold shadow-md transition-all hover:scale-105"
                >
                  Solicitar Orçamento
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* List Reviews */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-amber-500" />
              Avaliações de Clientes
            </h3>
            
            {worker.reviews.length === 0 ? (
              <p className="text-gray-500 italic">Este profissional ainda não possui avaliações detalhadas.</p>
            ) : (
              <div className="space-y-6">
                {worker.reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-2">
                        <div className="bg-slate-100 p-2 rounded-full">
                          <User className="h-4 w-4 text-slate-500" />
                        </div>
                        <span className="font-semibold text-gray-900">{review.clientName}</span>
                      </div>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {review.date}
                      </span>
                    </div>
                    <div className="mb-2">
                      {renderStars(review.rating)}
                    </div>
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Review Form */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 h-fit">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Avaliar Profissional</h3>
            <p className="text-gray-500 text-sm mb-6">Contratou {worker.name}? Conte como foi sua experiência.</p>
            
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sua Nota</label>
                <div className="flex items-center gap-2 mb-2">
                   {renderStars(newReview.rating, true)}
                   <span className="text-sm text-gray-500 ml-2">
                     {newReview.rating === 5 ? 'Excelente' : newReview.rating === 1 ? 'Ruim' : ''}
                   </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Seu Nome</label>
                <input
                  type="text"
                  required
                  value={newReview.clientName}
                  onChange={(e) => setNewReview({ ...newReview, clientName: e.target.value })}
                  className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-amber-500 focus:border-amber-500"
                  placeholder="Ex: João Silva"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Comentário</label>
                <textarea
                  required
                  rows={3}
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  className="w-full border-gray-300 rounded-md shadow-sm border p-2 focus:ring-amber-500 focus:border-amber-500"
                  placeholder="O que você achou do serviço?"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? 'Enviando...' : <><Send className="h-4 w-4" /> Enviar Avaliação</>}
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WorkerDetails;