import React, { useState } from 'react';
import { WorkerProfile, ServiceCategory } from '../types';
import { CATEGORIES_DATA } from '../constants';
import { HardHat, Mail, Lock, User, Briefcase, ArrowRight, CheckCircle } from 'lucide-react';

interface WorkerAuthProps {
  onLogin: (email: string, pass: string) => void;
  onRegister: (worker: WorkerProfile) => void;
  error?: string;
}

const WorkerAuth: React.FC<WorkerAuthProps> = ({ onLogin, onRegister, error }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  // Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register State
  const [regData, setRegData] = useState<Partial<WorkerProfile>>({
    name: '',
    email: '',
    password: '',
    category: '',
    specialties: [],
    description: '',
    imageUrl: 'https://picsum.photos/200/200'
  });
  const [specialtiesInput, setSpecialtiesInput] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regData.name || !regData.email || !regData.password || !regData.category) return;

    const newWorker: WorkerProfile = {
      id: Date.now().toString(),
      name: regData.name,
      email: regData.email,
      password: regData.password,
      category: regData.category,
      rating: 5.0,
      completedJobs: 0,
      imageUrl: regData.imageUrl || 'https://picsum.photos/200/200',
      description: regData.description || 'Profissional parceiro ConstruMaster.',
      specialties: specialtiesInput.split(',').map(s => s.trim()).filter(s => s !== ''),
      reviews: []
    };

    onRegister(newWorker);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side - Banner */}
        <div className="md:w-5/12 bg-amber-500 p-8 flex flex-col justify-between text-white">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <HardHat className="h-8 w-8" />
              <span className="font-bold text-xl">Sou Profissional</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">
              {isLogin ? 'Bem-vindo de volta!' : 'Junte-se ao time!'}
            </h2>
            <p className="text-amber-100 text-lg">
              {isLogin 
                ? 'Acesse seu painel para ver novas oportunidades e gerenciar seus serviços.' 
                : 'Cadastre-se para receber pedidos de orçamento e expandir sua clientela.'}
            </p>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-sm opacity-80 mb-2">
              {isLogin ? 'Ainda não tem cadastro?' : 'Já possui conta?'}
            </p>
            <button 
              onClick={() => { setIsLogin(!isLogin); setEmail(''); setPassword(''); }}
              className="bg-white text-amber-600 px-6 py-2 rounded-full font-bold shadow-lg hover:bg-gray-100 transition w-full md:w-auto"
            >
              {isLogin ? 'Criar Conta' : 'Fazer Login'}
            </button>
          </div>
        </div>

        {/* Right Side - Forms */}
        <div className="md:w-7/12 p-8 md:p-12 bg-gray-50 overflow-y-auto max-h-[90vh]">
          {error && (
            <div className="mb-6 p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
              {error}
            </div>
          )}

          {isLogin ? (
            <form onSubmit={handleLoginSubmit} className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800">Acessar Painel</h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input 
                    type="email" required 
                    className="pl-10 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input 
                    type="password" required 
                    className="pl-10 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500"
                    placeholder="******"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg hover:bg-slate-800 transition flex items-center justify-center gap-2">
                Entrar <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-800">Cadastro de Profissional</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input 
                      type="text" required 
                      className="pl-9 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500"
                      value={regData.name} onChange={e => setRegData({...regData, name: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Especialidade Principal</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <select
                      required
                      className="pl-9 w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500 bg-white"
                      value={regData.category}
                      onChange={e => setRegData({...regData, category: e.target.value})}
                    >
                      <option value="">Selecione...</option>
                      {CATEGORIES_DATA.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.id}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" required 
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500"
                  value={regData.email} onChange={e => setRegData({...regData, email: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                <input 
                  type="password" required 
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500"
                  value={regData.password} onChange={e => setRegData({...regData, password: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Especialidades (separadas por vírgula)</label>
                <input 
                  type="text" 
                  placeholder="Ex: Porcelanato, Reboco, Drywall"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500"
                  value={specialtiesInput} onChange={e => setSpecialtiesInput(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
                <textarea 
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-amber-500 focus:border-amber-500"
                  value={regData.description} onChange={e => setRegData({...regData, description: e.target.value})}
                />
              </div>

              <button type="submit" className="w-full bg-amber-500 text-white font-bold py-3 rounded-lg hover:bg-amber-600 transition flex items-center justify-center gap-2 mt-4">
                Cadastrar e Entrar <CheckCircle className="h-5 w-5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkerAuth;