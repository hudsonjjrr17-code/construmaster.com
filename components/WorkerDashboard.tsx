import React from 'react';
import { WorkerProfile, ClientLead } from '../types';
import { HardHat, LogOut, Star, Award, Calendar, Phone, MapPin, Briefcase } from 'lucide-react';

interface WorkerDashboardProps {
  worker: WorkerProfile;
  leads: ClientLead[];
  onLogout: () => void;
}

const WorkerDashboard: React.FC<WorkerDashboardProps> = ({ worker, leads, onLogout }) => {
  // Filtra leads relevantes: Aqueles da mesma categoria do trabalhador
  const myLeads = leads.filter(lead => 
    (lead.serviceCategory === worker.category) || 
    (lead.preferredWorkerId === worker.id)
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HardHat className="h-6 w-6 text-amber-500" />
            <span className="font-bold text-lg">Painel do Profissional</span>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 text-sm hover:text-amber-400 transition"
          >
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row items-center gap-6 bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8">
          <img 
            src={worker.imageUrl} 
            alt={worker.name} 
            className="h-24 w-24 rounded-full object-cover border-4 border-amber-100"
          />
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-gray-900">Olá, {worker.name}</h1>
            <p className="text-gray-500">{worker.category} • {worker.specialties.join(', ')}</p>
          </div>
          <div className="flex gap-6 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 text-amber-500 font-bold text-xl">
                <Star className="h-5 w-5 fill-current" /> {worker.rating.toFixed(1)}
              </div>
              <span className="text-xs text-gray-400">Avaliação</span>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 text-slate-700 font-bold text-xl">
                <Award className="h-5 w-5" /> {worker.completedJobs}
              </div>
              <span className="text-xs text-gray-400">Obras Feitas</span>
            </div>
          </div>
        </div>

        {/* Opportunities / Leads */}
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-amber-500" /> Oportunidades e Serviços
        </h2>

        {myLeads.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500">Nenhum serviço disponível para sua categoria no momento.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {myLeads.map(lead => (
              <div key={lead.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide
                      ${lead.status === 'Novo' ? 'bg-blue-100 text-blue-700' : 
                        lead.status === 'Em Andamento' ? 'bg-yellow-100 text-yellow-700' : 
                        'bg-green-100 text-green-700'}`}>
                      {lead.status}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {lead.date}
                    </span>
                  </div>
                  
                  <h3 className="font-bold text-lg text-gray-900 mb-1">{lead.clientName}</h3>
                  <div className="text-sm text-gray-600 mb-4 flex flex-col gap-1">
                     <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {lead.phone}</span>
                     {lead.email && <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {lead.email}</span>}
                  </div>
                  
                  <div className="bg-gray-50 p-3 rounded-lg mb-4">
                    <p className="text-sm text-gray-700 italic">"{lead.description}"</p>
                  </div>

                  {lead.preferredWorkerId === worker.id && (
                     <div className="mb-4 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded w-fit">
                       ★ O cliente solicitou você especificamente
                     </div>
                  )}

                  <button className="w-full bg-slate-900 text-white py-2 rounded-lg font-medium hover:bg-slate-800 transition">
                    Entrar em Contato
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkerDashboard;