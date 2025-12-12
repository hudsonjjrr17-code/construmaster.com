import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { WorkerProfile, ServiceCategory, ClientLead, QuoteRequest, Review } from './types';
import { WORKERS_DATA, CATEGORIES_DATA } from './constants';
import QuoteForm from './components/QuoteForm';
import AIConsultant from './components/AIConsultant';
import AdminPanel from './components/AdminPanel';
import { 
  Menu, X, Phone, Star, Hammer, MapPin, 
  ArrowRight, HardHat, Lock, ShieldCheck, Clock, ThumbsUp
} from 'lucide-react';

// --- Shared Layout Components ---

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path ? 'text-amber-400 font-semibold' : 'text-gray-300 hover:text-white';
  const mobileIsActive = (path: string) => location.pathname === path ? 'text-amber-400 font-bold bg-slate-800' : 'text-white hover:bg-slate-800';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'glass-nav py-2 shadow-lg bg-slate-900/95' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer group select-none" 
            onClick={() => navigate('/')}
          >
            <div className="bg-gradient-to-br from-amber-400 to-amber-600 p-2 rounded-lg shadow-lg group-hover:scale-105 transition-transform">
              <HardHat className="h-6 w-6 text-white" />
            </div>
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white group-hover:text-amber-400 transition-colors">
              Constru<span className="text-amber-500">Master</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link to="/" className={`text-sm transition-colors ${isActive('/')}`}>Início</Link>
              <Link to="/quote" className={`text-sm transition-colors ${isActive('/quote')}`}>Serviços</Link>
              <Link 
                to="/quote"
                className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:shadow-amber-500/30 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Pedir Orçamento
              </Link>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 focus:outline-none transition-colors"
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full bg-slate-900/95 backdrop-blur-xl border-t border-white/10 transition-all duration-300 ease-in-out origin-top ${isMenuOpen ? 'scale-y-100 opacity-100 max-h-screen' : 'scale-y-0 opacity-0 max-h-0'}`}>
        <div className="px-4 pt-4 pb-6 space-y-2">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className={`block w-full text-left px-4 py-4 rounded-xl text-lg font-medium transition-colors ${mobileIsActive('/')}`}>Início</Link>
          <Link to="/quote" onClick={() => setIsMenuOpen(false)} className="block w-full text-left px-4 py-4 rounded-xl text-lg font-bold text-amber-950 bg-amber-500 hover:bg-amber-400 mt-4 shadow-lg text-center">
             Solicitar Orçamento
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-amber-500 p-1.5 rounded-md">
                <HardHat className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">ConstruMaster</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Transformando projetos em realidade com excelência. Conectamos você aos profissionais mais qualificados do mercado.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg text-amber-500">Serviços</h4>
            <div className="grid grid-cols-1 gap-3 text-slate-400 text-sm">
              <Link to="/quote" className="hover:text-amber-400 transition-colors flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Reformas Gerais</Link>
              <Link to="/quote" className="hover:text-amber-400 transition-colors flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Pintura</Link>
              <Link to="/quote" className="hover:text-amber-400 transition-colors flex items-center gap-2"><ArrowRight className="h-3 w-3" /> Elétrica e Hidráulica</Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg text-amber-500">Contato</h4>
            <div className="space-y-4 text-slate-300 text-sm">
              <a href="https://wa.me/5535997355518" target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-slate-900 p-3 rounded-xl border border-slate-800 hover:border-amber-500 transition-colors">
                <Phone className="h-5 w-5 text-amber-500" /> 
                <span className="font-medium">(35) 99735-5518</span>
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-amber-500" /> 
                <span>Poços de Caldas - MG</span>
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm gap-4">
          <p className="text-center md:text-left">&copy; {new Date().getFullYear()} ConstruMaster.</p>
          <Link to="/admin" className="flex items-center gap-1 hover:text-amber-500 transition-colors px-4 py-2 rounded-lg hover:bg-slate-900">
            <Lock className="h-3 w-3" /> Área Restrita
          </Link>
        </div>
      </div>
    </footer>
  );
};

// --- Admin Login Component ---

const AdminLogin: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'construmaster' && password === '886424') {
      onLogin();
    } else {
      setError('Credenciais inválidas.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-2xl w-full max-w-sm border-t-8 border-amber-500">
        <div className="flex justify-center mb-8">
           <div className="bg-slate-900 p-4 rounded-2xl shadow-lg transform -rotate-3">
             <Lock className="h-8 w-8 text-amber-500" />
           </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">Acesso Restrito</h2>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 border border-red-100 text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Usuário</label>
            <input 
              type="text" 
              className="w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-lg p-3.5 text-base focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Senha</label>
            <input 
              type="password" 
              className="w-full bg-gray-50 border border-gray-200 text-gray-800 rounded-lg p-3.5 text-base focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-slate-800 transition shadow-lg active:scale-95"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Page Components ---

const Home: React.FC<{ 
  onCategorySelect: (cat: ServiceCategory) => void,
  onAiOpen: () => void 
}> = ({ onCategorySelect, onAiOpen }) => {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541976844346-718be99cbc10?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Construção Moderna" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/80 to-slate-900/90 sm:bg-gradient-to-r sm:from-slate-950 sm:via-slate-900/90 sm:to-slate-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 text-center sm:text-left w-full pt-20 pb-12 sm:pt-0">
          <div className="animate-fade-in-up">
            <span className="inline-block py-1.5 px-4 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs sm:text-sm font-bold tracking-wider mb-6 backdrop-blur-md">
              SOLUÇÕES DE PONTA A PONTA
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
              Sua obra em <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">boas mãos.</span>
            </h1>
            <p className="mt-4 text-base sm:text-xl text-slate-300 max-w-2xl mb-10 font-light leading-relaxed mx-auto sm:mx-0">
              Gerenciamos sua tranquilidade da fundação ao acabamento. Conecte-se com os melhores profissionais da região.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
              <Link 
                to="/quote"
                className="w-full sm:w-auto px-8 py-4 bg-amber-500 rounded-full text-white font-bold text-lg hover:bg-amber-600 transition-all shadow-lg hover:shadow-amber-500/40 flex items-center justify-center gap-2 active:scale-95"
              >
                <Hammer className="h-5 w-5" /> Solicitar Orçamento
              </Link>
              <button 
                onClick={onAiOpen}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Star className="h-5 w-5 text-amber-400" /> Ajuda com IA
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section - Mobile Scroll Snap */}
      <div className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 group">
              <div className="bg-amber-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Profissionais Verificados</h3>
              <p className="text-slate-500 text-sm">Todos os nossos parceiros passam por rigorosa análise de antecedentes.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 group">
              <div className="bg-amber-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <Clock className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Atendimento Rápido</h3>
              <p className="text-slate-500 text-sm">Receba orçamentos sem a burocracia das empreiteiras tradicionais.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 group">
              <div className="bg-amber-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <ThumbsUp className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Garantia de Qualidade</h3>
              <p className="text-slate-500 text-sm">Acompanhamos o processo para garantir sua satisfação total.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section - The Animated Tabs */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-xs sm:text-sm font-bold text-amber-600 uppercase tracking-widest mb-2">Nossos Serviços</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-slate-900 px-4">
              O que você precisa construir hoje?
            </p>
            <div className="w-24 h-1.5 bg-amber-500 mx-auto mt-6 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-2 sm:px-0">
            {CATEGORIES_DATA.map((cat, index) => {
               const Icon = cat.icon;
               return (
                <div 
                  key={cat.id} 
                  onClick={() => { onCategorySelect(cat.id as ServiceCategory); navigate('/quote'); }}
                  className="group relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-100 overflow-hidden active:scale-[0.98] animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* --- Animation Layer: Background Fill --- */}
                  <div className="absolute inset-0 bg-amber-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-0 rounded-2xl"></div>
                  
                  <div className="relative z-10 flex flex-col h-full group-hover:text-white transition-colors duration-300">
                    {/* --- Animation Layer: Icon --- */}
                    <div className="w-14 h-14 mb-5 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-sm">
                      <Icon className="h-7 w-7 text-slate-700 group-hover:text-amber-600 transition-colors duration-300" strokeWidth={1.5} />
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-white transition-colors duration-300">
                      {cat.id}
                    </h3>
                    
                    <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow group-hover:text-amber-50 transition-colors duration-300">
                      {cat.description}
                    </p>
                    
                    <div className="flex items-center text-sm font-bold text-slate-900 group-hover:text-white transition-colors duration-300 mt-auto">
                      Solicitar <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative py-20 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-2xl sm:text-4xl font-bold text-white mb-6">Dúvidas sobre materiais ou etapas?</h2>
            <p className="text-slate-300 text-base sm:text-xl mb-10 max-w-2xl mx-auto font-light">
              Nossa IA especializada ajuda você a planejar sua obra antes de pedir um orçamento.
            </p>
            <button 
              onClick={onAiOpen}
              className="w-full sm:w-auto inline-flex justify-center items-center gap-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-10 py-4 rounded-full font-bold shadow-2xl hover:shadow-amber-500/50 active:scale-95 transition-all text-lg"
            >
              <Star className="h-6 w-6" /> Falar com Consultor
            </button>
        </div>
      </div>
    </>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  // State for Data
  const [workers, setWorkers] = useState<WorkerProfile[]>(WORKERS_DATA); // Mantido apenas para uso interno do Admin
  const [leads, setLeads] = useState<ClientLead[]>([]);
  
  // State for Selections
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  
  // State for Admin Auth
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // UI State
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);

  // Handlers
  const handleSaveLead = (request: QuoteRequest) => {
    const newLead: ClientLead = {
      id: Date.now().toString(),
      clientName: request.clientName,
      phone: request.phone,
      email: request.email,
      serviceCategory: request.serviceCategory as string,
      description: request.description,
      date: new Date().toLocaleDateString('pt-BR'),
      status: 'Novo',
      preferredWorkerId: undefined
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const handleUpdateLeadStatus = (leadId: string, newStatus: ClientLead['status']) => {
    setLeads(prevLeads => prevLeads.map(lead => 
      lead.id === leadId ? { ...lead, status: newStatus } : lead
    ));
  };

  const handleAddWorker = (newWorker: WorkerProfile) => {
    if (!newWorker.reviews) newWorker.reviews = [];
    setWorkers(prev => [...prev, newWorker]);
  };

  const handleQuoteSuccess = () => {
    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 5000);
  };

  const ScrollToTop = () => {
    const { pathname } = useLocation();
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [pathname]);
    return null;
  };

  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen font-sans bg-gray-50 text-slate-800">
        <Navbar />

        {/* Success Banner */}
        {successMessage && (
          <div className="fixed top-24 left-0 right-0 mx-auto w-full max-w-sm px-4 z-50 animate-fade-in-up">
            <div className="bg-green-600 text-white py-4 px-6 rounded-2xl shadow-2xl flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full"><ThumbsUp className="h-5 w-5" /></div>
              <div>
                 <p className="font-bold">Sucesso!</p>
                 <p className="text-sm text-green-100">Solicitação enviada. Aguarde.</p>
              </div>
            </div>
          </div>
        )}

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <Home 
                onCategorySelect={setSelectedCategory} 
                onAiOpen={() => setIsAiOpen(true)}
              />
            } />
            
            <Route path="/quote" element={
              <div className="pt-24 pb-12 min-h-screen bg-gray-100 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')]">
                <div className="px-4 sm:px-0">
                  <QuoteWrapper 
                    selectedCategory={selectedCategory} 
                    onSaveLead={handleSaveLead}
                    onSuccess={handleQuoteSuccess}
                    onResetCategory={() => setSelectedCategory(null)}
                  />
                </div>
              </div>
            } />

            <Route path="/admin" element={
              isAdminLoggedIn ? (
                <div className="pt-20">
                  <AdminPanel 
                    leads={leads}
                    onAddWorker={handleAddWorker}
                    onUpdateLeadStatus={handleUpdateLeadStatus}
                  />
                </div>
              ) : (
                <AdminLogin onLogin={() => setIsAdminLoggedIn(true)} />
              )
            } />
            
            <Route path="/workers" element={<Navigate to="/" />} />
            <Route path="/worker/:id" element={<Navigate to="/" />} />
            <Route path="/pro/*" element={<Navigate to="/" />} />

          </Routes>
        </main>

        <Footer />

        {!isAiOpen && (
          <FloatingAIButton onClick={() => setIsAiOpen(true)} />
        )}

        {isAiOpen && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto transition-opacity" onClick={() => setIsAiOpen(false)}></div>
            <div className="w-full sm:max-w-sm h-[70vh] sm:h-[500px] pointer-events-auto transform transition-transform animate-fade-in-up bg-white sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col">
              <AIConsultant onClose={() => setIsAiOpen(false)} />
            </div>
          </div>
        )}
      </div>
    </HashRouter>
  );
};

// --- Helper Components ---

const QuoteWrapper: React.FC<{
  selectedCategory: ServiceCategory | null;
  onSaveLead: (data: QuoteRequest) => void;
  onSuccess: () => void;
  onResetCategory: () => void;
}> = ({ selectedCategory, onSaveLead, onSuccess, onResetCategory }) => {
  const navigate = useNavigate();
  return (
    <QuoteForm 
      initialCategory={selectedCategory}
      onSuccess={() => {
        onSuccess();
        onResetCategory(); 
        navigate('/');
      }}
      onCancel={() => {
        navigate(-1);
      }}
      onSaveLead={onSaveLead}
    />
  );
};

const FloatingAIButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-slate-900 text-white p-4 rounded-full shadow-2xl hover:bg-amber-500 transition-all z-40 border-4 border-white/20 hover:scale-110 active:scale-95 group"
      title="Consultor IA"
    >
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
      </span>
      <Star className="h-6 w-6 text-amber-400 group-hover:text-white transition-colors" />
    </button>
  );
};

export default App;