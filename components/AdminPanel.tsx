import React, { useState, useMemo } from 'react';
import { ClientLead, WorkerProfile, ServiceCategory } from '../types';
import { CATEGORIES_DATA } from '../constants';
import { 
  Users, UserPlus, Save, Briefcase, Phone, Mail, Calendar, Search, 
  ChevronLeft, ChevronRight, ChevronUp, ChevronDown 
} from 'lucide-react';

interface AdminPanelProps {
  leads: ClientLead[];
  onAddWorker: (worker: WorkerProfile) => void;
  onUpdateLeadStatus: (leadId: string, newStatus: ClientLead['status']) => void;
}

type SortField = 'date' | 'clientName';
type SortOrder = 'asc' | 'desc';

const ITEMS_PER_PAGE = 5;

const AdminPanel: React.FC<AdminPanelProps> = ({ leads, onAddWorker, onUpdateLeadStatus }) => {
  const [activeTab, setActiveTab] = useState<'LEADS' | 'NEW_WORKER'>('LEADS');
  
  // State for Sorting and Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  // State for new worker form
  const [newWorker, setNewWorker] = useState<Partial<WorkerProfile>>({
    name: '',
    category: '',
    description: '',
    specialties: [],
    imageUrl: 'https://picsum.photos/200/200'
  });
  const [specialtiesInput, setSpecialtiesInput] = useState('');

  // --- Logic for Leads Table ---

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc'); // Default to ascending for new field
    }
    setCurrentPage(1); // Reset to first page on sort change
  };

  const processedLeads = useMemo(() => {
    // 1. Sort
    const sorted = [...leads].sort((a, b) => {
      let valA: any = a[sortField];
      let valB: any = b[sortField];

      // Custom parsing for Date (DD/MM/YYYY)
      if (sortField === 'date') {
        const parseDate = (dateStr: string) => {
          const parts = dateStr.split('/');
          // Month is 0-indexed in JS Date, but we just need comparable values
          if (parts.length === 3) return new Date(parseInt(parts[2]), parseInt(parts[1]) - 1, parseInt(parts[0])).getTime();
          return 0;
        };
        valA = parseDate(a.date);
        valB = parseDate(b.date);
      } else {
        // String comparison for names (case insensitive)
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [leads, sortField, sortOrder]);

  // 2. Paginate
  const totalPages = Math.ceil(processedLeads.length / ITEMS_PER_PAGE);
  const paginatedLeads = processedLeads.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // --- Logic for Worker Form ---

  const handleWorkerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorker.name || !newWorker.category) return;

    const worker: WorkerProfile = {
      id: Date.now().toString(),
      name: newWorker.name,
      category: newWorker.category,
      rating: 5.0, // New workers start with 5 stars
      completedJobs: 0,
      imageUrl: newWorker.imageUrl || 'https://picsum.photos/200/200',
      description: newWorker.description || 'Profissional recém cadastrado na plataforma.',
      specialties: specialtiesInput.split(',').map(s => s.trim()).filter(s => s !== ''),
      reviews: []
    };

    onAddWorker(worker);
    alert('Profissional cadastrado com sucesso!');
    
    // Reset form
    setNewWorker({ name: '', category: '', description: '', imageUrl: 'https://picsum.photos/200/200' });
    setSpecialtiesInput('');
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <span className="w-4 h-4 inline-block ml-1 opacity-20"><ChevronDown className="h-3 w-3" /></span>;
    return sortOrder === 'asc' 
      ? <ChevronUp className="h-3 w-3 inline-block ml-1" /> 
      : <ChevronDown className="h-3 w-3 inline-block ml-1" />;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Novo': return 'bg-blue-100 text-blue-800';
      case 'Em Andamento': return 'bg-yellow-100 text-yellow-800';
      case 'Concluído': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-2">
          <Briefcase className="h-8 w-8 text-amber-500" />
          Painel Administrativo
        </h1>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('LEADS')}
            className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 ${
              activeTab === 'LEADS' 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Users className="h-5 w-5" /> Clientes (Leads)
          </button>
          <button
            onClick={() => setActiveTab('NEW_WORKER')}
            className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 ${
              activeTab === 'NEW_WORKER' 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <UserPlus className="h-5 w-5" /> Cadastrar Prestador
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          
          {/* TAB: LEADS */}
          {activeTab === 'LEADS' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Solicitações de Orçamento</h2>
                <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  Total: {leads.length}
                </span>
              </div>
              
              {leads.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Search className="h-12 w-12 mx-auto mb-2 opacity-20" />
                  <p>Nenhum pedido de orçamento recebido ainda.</p>
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto min-h-[300px]">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th 
                            onClick={() => handleSort('clientName')}
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 hover:text-amber-600 transition-colors select-none"
                          >
                            Cliente <SortIcon field="clientName" />
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contato</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Serviço</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descrição</th>
                           <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th 
                            onClick={() => handleSort('date')}
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 hover:text-amber-600 transition-colors select-none"
                          >
                            Data <SortIcon field="date" />
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {paginatedLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{lead.clientName}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex flex-col text-sm text-gray-500">
                                <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {lead.phone}</span>
                                {lead.email && <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {lead.email}</span>}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-amber-100 text-amber-800">
                                {lead.serviceCategory}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-500 max-w-xs truncate" title={lead.description}>
                                {lead.description}
                              </div>
                            </td>
                             <td className="px-6 py-4 whitespace-nowrap">
                              <select
                                value={lead.status}
                                onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as ClientLead['status'])}
                                className={`text-xs font-semibold rounded-full px-2 py-1 border-0 cursor-pointer focus:ring-2 focus:ring-amber-500 outline-none appearance-none pr-6 bg-no-repeat bg-[right_0.2rem_center] ${getStatusColor(lead.status)}`}
                                style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundSize: '1.25em 1.25em' }}
                              >
                                <option value="Novo">Novo</option>
                                <option value="Em Andamento">Em Andamento</option>
                                <option value="Concluído">Concluído</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> {lead.date}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                      <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                        <div>
                          <p className="text-sm text-gray-700">
                            Mostrando <span className="font-medium">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> a <span className="font-medium">{Math.min(currentPage * ITEMS_PER_PAGE, leads.length)}</span> de <span className="font-medium">{leads.length}</span> resultados
                          </p>
                        </div>
                        <div>
                          <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                            <button
                              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                              disabled={currentPage === 1}
                              className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <span className="sr-only">Anterior</span>
                              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                            </button>
                            {/* Page Indicator */}
                            <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                              Página {currentPage} de {totalPages}
                            </span>
                            <button
                              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                              disabled={currentPage === totalPages}
                              className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <span className="sr-only">Próximo</span>
                              <ChevronRight className="h-5 w-5" aria-hidden="true" />
                            </button>
                          </nav>
                        </div>
                      </div>
                      
                      {/* Mobile Pagination View */}
                      <div className="flex items-center justify-between w-full sm:hidden">
                        <button
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          disabled={currentPage === 1}
                          className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                        >
                          Anterior
                        </button>
                        <span className="text-sm text-gray-700">
                          {currentPage} / {totalPages}
                        </span>
                        <button
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          disabled={currentPage === totalPages}
                          className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                        >
                          Próximo
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* TAB: NEW WORKER */}
          {activeTab === 'NEW_WORKER' && (
            <div className="p-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Cadastrar Novo Profissional</h2>
              <form onSubmit={handleWorkerSubmit} className="max-w-2xl space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                    <input
                      required
                      type="text"
                      className="w-full border border-gray-300 rounded-md p-2 focus:ring-amber-500 focus:border-amber-500"
                      value={newWorker.name}
                      onChange={e => setNewWorker({...newWorker, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                    <select
                      required
                      className="w-full border border-gray-300 rounded-md p-2 focus:ring-amber-500 focus:border-amber-500 bg-white"
                      value={newWorker.category}
                      onChange={e => setNewWorker({...newWorker, category: e.target.value})}
                    >
                      <option value="">Selecione...</option>
                      {CATEGORIES_DATA.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.id}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Especialidades (separadas por vírgula)</label>
                  <input
                    type="text"
                    placeholder="Ex: Reboco, Porcelanato, Textura"
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-amber-500 focus:border-amber-500"
                    value={specialtiesInput}
                    onChange={e => setSpecialtiesInput(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Descrição / Bio</label>
                  <textarea
                    rows={3}
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-amber-500 focus:border-amber-500"
                    value={newWorker.description}
                    onChange={e => setNewWorker({...newWorker, description: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL da Foto (Opcional)</label>
                  <input
                    type="text"
                    placeholder="https://..."
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-amber-500 focus:border-amber-500"
                    value={newWorker.imageUrl}
                    onChange={e => setNewWorker({...newWorker, imageUrl: e.target.value})}
                  />
                  <p className="text-xs text-gray-500 mt-1">Se deixar em branco, usaremos uma imagem genérica.</p>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg shadow transition flex items-center justify-center gap-2"
                  >
                    <Save className="h-5 w-5" /> Salvar Profissional
                  </button>
                </div>

              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;