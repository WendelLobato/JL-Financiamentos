// src/pages/admin/UserForm.jsx
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import { Calendar, HelpCircle, ChevronDown, Eye, EyeOff, ArrowLeft } from 'lucide-react';

// Dados mockados - será substituído pela API
const MOCK_USERS = [
  { 
    id: 1, 
    name: 'João Silva', 
    role: 'Administrador', 
    phone: '(11) 98765-4321', 
    username: 'joao.silva', 
    document: '123.456.789-00', 
    birthDate: '15/05/1985', 
    email: 'joao.silva@jlfinanciamentos.com.br' 
  },
  { 
    id: 2, 
    name: 'Maria Santos', 
    role: 'Operador', 
    phone: '(11) 91234-5678', 
    username: 'maria.santos', 
    document: '234.567.890-11', 
    birthDate: '22/08/1990', 
    email: 'maria.santos@jlfinanciamentos.com.br' 
  },
  { 
    id: 3, 
    name: 'Pedro Costa', 
    role: 'Gerente Financeiro', 
    phone: '(11) 99876-5432', 
    username: 'pedro.costa', 
    document: '345.678.901-22', 
    birthDate: '03/12/1982', 
    email: 'pedro.costa@jlfinanciamentos.com.br' 
  },
  { 
    id: 4, 
    name: 'Ana Oliveira', 
    role: 'Operador', 
    phone: '(11) 95544-3322', 
    username: 'ana.oliveira', 
    document: '456.789.012-33', 
    birthDate: '10/03/1995', 
    email: 'ana.oliveira@jlfinanciamentos.com.br' 
  },
  { 
    id: 5, 
    name: 'Carlos Souza', 
    role: 'Administrador', 
    phone: '(11) 97788-9966', 
    username: 'carlos.souza', 
    document: '567.890.123-44', 
    birthDate: '27/07/1988', 
    email: 'carlos.souza@jlfinanciamentos.com.br' 
  }
];

const UserForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    nome: '',
    cpf: '',
    dataNascimento: '',
    ddd: '',
    telefone: '',
    email: '',
    username: '',
    perfil: 'Operador',
    senha: '',
    confirmarSenha: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const perfis = ['Administrador', 'Gerente Financeiro', 'Operador'];

  const applyCpfMask = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})/, '$1-$2')
      .replace(/(-\d{2})\d+$/, '$1');
  };

  const applyPhoneMask = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{5})(\d)/, '$1-$2')
      .replace(/(-\d{4})\d+$/, '$1');
  };

  const applyDateMask = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{2})(\d)/, '$1/$2')
      .replace(/(\d{2})(\d)/, '$1/$2')
      .replace(/(\d{4})\d+$/, '$1');
  };

  // Carregar dados do usuário se estiver editando
  useEffect(() => {
    if (isEditing) {
      setLoading(true);
      // Simular chamada API
      setTimeout(() => {
        const user = MOCK_USERS.find(u => u.id === parseInt(id));
        if (user) {
          const phoneMatch = user.phone.match(/\((\d{2})\)\s(.+)/);
          setFormData({
            nome: user.name || '',
            cpf: user.document || '',
            dataNascimento: user.birthDate || '',
            ddd: phoneMatch ? phoneMatch[1] : '',
            telefone: phoneMatch ? phoneMatch[2] : '',
            email: user.email || '',
            username: user.username || '',
            perfil: user.role || 'Operador',
            senha: '',
            confirmarSenha: ''
          });
        }
        setLoading(false);
      }, 500);
    }
  }, [id, isEditing]);

  const handleChange = (field, value) => {
    let formattedValue = value;
    
    if (field === 'cpf') {
      formattedValue = applyCpfMask(value);
    } else if (field === 'telefone') {
      formattedValue = applyPhoneMask(value);
    } else if (field === 'dataNascimento') {
      formattedValue = applyDateMask(value);
    }
    
    setFormData(prev => ({ ...prev, [field]: formattedValue }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.nome.trim()) newErrors.nome = 'Nome completo é obrigatório';
    if (!formData.cpf.trim()) newErrors.cpf = 'CPF é obrigatório';
    if (formData.cpf.replace(/\D/g, '').length !== 11) newErrors.cpf = 'CPF inválido';
    
    if (!formData.dataNascimento.trim()) newErrors.dataNascimento = 'Data de nascimento é obrigatória';
    if (!formData.ddd.trim()) newErrors.ddd = 'DDD é obrigatório';
    if (!formData.telefone.trim()) newErrors.telefone = 'Telefone é obrigatório';
    
    if (!formData.email.trim()) newErrors.email = 'E-mail é obrigatório';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'E-mail inválido';
    
    if (!formData.username.trim()) newErrors.username = 'Nome de usuário é obrigatório';
    
    if (!isEditing) {
      if (!formData.senha) newErrors.senha = 'Senha é obrigatória';
      if (formData.senha.length < 6) newErrors.senha = 'Senha deve ter pelo menos 6 caracteres';
      if (formData.senha !== formData.confirmarSenha) newErrors.confirmarSenha = 'As senhas não coincidem';
    } else if (formData.senha || formData.confirmarSenha) {
      if (formData.senha.length < 6) newErrors.senha = 'Senha deve ter pelo menos 6 caracteres';
      if (formData.senha !== formData.confirmarSenha) newErrors.confirmarSenha = 'As senhas não coincidem';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    const userData = {
      id: id ? parseInt(id) : undefined,
      name: formData.nome,
      document: formData.cpf,
      birthDate: formData.dataNascimento,
      phone: `(${formData.ddd}) ${formData.telefone}`,
      email: formData.email,
      username: formData.username,
      role: formData.perfil,
      status: 'Ativo',
      ...(formData.senha && { password: formData.senha })
    };
    
    setTimeout(() => {
      console.log('Salvar usuário:', userData);
      setLoading(false);
      navigate('/admin/usuarios');
    }, 500);
  };

  return (
    <MainLayout>
      <div className="p-4">
        <div className="mb-2">
          <p className="text-font-2-xs text-g5">
            Configurações {'>'} 
            <button 
              onClick={() => navigate('/admin/usuarios')}
              className="hover:text-c6 transition-colors"
            >
              Usuários
            </button>
            {' > '}
            <span className="text-g7">
              {isEditing ? 'Editar usuário' : 'Criar novo usuário'}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/admin/usuarios')}
            className="text-g6 hover:text-c6 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-font-1-xl text-g9">
            {isEditing ? 'Editar Usuário' : 'Criar Novo Usuário'}
          </h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <form onSubmit={handleSubmit}>
            {/* SEÇÃO 1: DADOS PESSOAIS DO USUÁRIO */}
            <div className="mb-8">
              <h3 className="text-font-2-m font-semibold text-g9 mb-4">
                Dados pessoais do usuário
              </h3>
              
              <div className="space-y-4">
                {/* Nome completo */}
                <div>
                  <label className="block text-font-2-xs text-g6 mb-1">
                    Nome completo <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => handleChange('nome', e.target.value)}
                    placeholder="Nome completo"
                    className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                      errors.nome ? 'border-red-500' : 'border-g3'
                    }`}
                  />
                  {errors.nome && <p className="text-font-2-xxs text-red-500 mt-1">{errors.nome}</p>}
                </div>
                
                {/* CPF e Data de nascimento */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-font-2-xs text-g6 mb-1">
                      CPF <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.cpf}
                      onChange={(e) => handleChange('cpf', e.target.value)}
                      placeholder="123.456.789-00"
                      maxLength={14}
                      className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                        errors.cpf ? 'border-red-500' : 'border-g3'
                      }`}
                    />
                    {errors.cpf && <p className="text-font-2-xxs text-red-500 mt-1">{errors.cpf}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-font-2-xs text-g6 mb-1">
                      Data de nascimento <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.dataNascimento}
                        onChange={(e) => handleChange('dataNascimento', e.target.value)}
                        placeholder="00/00/0000"
                        maxLength={10}
                        className={`w-full h-10 pl-3 pr-10 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                          errors.dataNascimento ? 'border-red-500' : 'border-g3'
                        }`}
                      />
                      <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-g5 pointer-events-none" />
                    </div>
                    {errors.dataNascimento && <p className="text-font-2-xxs text-red-500 mt-1">{errors.dataNascimento}</p>}
                  </div>
                </div>
                
                {/* DDD + Telefone + E-mail na mesma linha */}
                <div className="grid grid-cols-12 gap-3">
                  {/* DDD - 2 colunas */}
                  <div className="col-span-2">
                    <label className="block text-font-2-xs text-g6 mb-1">
                      DDD <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.ddd}
                      onChange={(e) => handleChange('ddd', e.target.value.replace(/\D/g, '').slice(0, 2))}
                      placeholder="00"
                      maxLength={2}
                      className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 text-center ${
                        errors.ddd ? 'border-red-500' : 'border-g3'
                      }`}
                    />
                    {errors.ddd && <p className="text-font-2-xxs text-red-500 mt-1">{errors.ddd}</p>}
                  </div>
                  
                  {/* Telefone - 4 colunas */}
                  <div className="col-span-4">
                    <label className="block text-font-2-xs text-g6 mb-1">
                      Telefone <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.telefone}
                      onChange={(e) => handleChange('telefone', e.target.value)}
                      placeholder="0 0000-0000"
                      maxLength={15}
                      className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                        errors.telefone ? 'border-red-500' : 'border-g3'
                      }`}
                    />
                    {errors.telefone && <p className="text-font-2-xxs text-red-500 mt-1">{errors.telefone}</p>}
                  </div>
                  
                  {/* E-mail - 6 colunas */}
                  <div className="col-span-6">
                    <label className="block text-font-2-xs text-g6 mb-1">
                      E-mail <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="email@email.com"
                      className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                        errors.email ? 'border-red-500' : 'border-g3'
                      }`}
                    />
                    {errors.email && <p className="text-font-2-xxs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="my-6">
              <hr className="border-t border-g2" />
            </div>

            {/* SEÇÃO 2: DADOS DO CADASTRO */}
            <div className="mb-8">
              <h3 className="text-font-2-m font-semibold text-g9 mb-4">
                Dados do cadastro
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Nome de usuário */}
                <div>
                  <label className="block text-font-2-xs text-g6 mb-1">
                    Nome de usuário <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => handleChange('username', e.target.value)}
                    placeholder="Nome do Usuário"
                    className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                      errors.username ? 'border-red-500' : 'border-g3'
                    }`}
                  />
                  {errors.username && <p className="text-font-2-xxs text-red-500 mt-1">{errors.username}</p>}
                </div>
                
                {/* Perfil */}
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <label className="text-font-2-xs text-g6">Perfil</label>
                    <HelpCircle className="w-3 h-3 text-g5 cursor-help" title="Selecione o nível de acesso do usuário" />
                  </div>
                  <div className="relative">
                    <select
                      value={formData.perfil}
                      onChange={(e) => handleChange('perfil', e.target.value)}
                      className="w-full h-10 px-3 pr-10 text-font-2-s text-g11 border border-g3 rounded-lg focus:outline-none focus:border-c6 transition-colors appearance-none bg-white"
                    >
                      {perfis.map(perfil => (
                        <option key={perfil} value={perfil}>{perfil}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-g5 pointer-events-none" />
                  </div>
                </div>
                
                {/* Senha */}
                <div>
                  <label className="block text-font-2-xs text-g6 mb-1">
                    Senha {!isEditing && <span className="text-red-500">*</span>}
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.senha}
                      onChange={(e) => handleChange('senha', e.target.value)}
                      placeholder="********"
                      className={`w-full h-10 pl-3 pr-10 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                        errors.senha ? 'border-red-500' : 'border-g3'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-g5 hover:text-g7"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.senha && <p className="text-font-2-xxs text-red-500 mt-1">{errors.senha}</p>}
                </div>
                
                {/* Confirmar Senha */}
                <div>
                  <label className="block text-font-2-xs text-g6 mb-1">
                    Confirmar Senha {!isEditing && <span className="text-red-500">*</span>}
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmarSenha}
                      onChange={(e) => handleChange('confirmarSenha', e.target.value)}
                      placeholder="********"
                      className={`w-full h-10 pl-3 pr-10 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                        errors.confirmarSenha ? 'border-red-500' : 'border-g3'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-g5 hover:text-g7"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmarSenha && <p className="text-font-2-xxs text-red-500 mt-1">{errors.confirmarSenha}</p>}
                </div>
              </div>
            </div>

            <div className="my-6">
              <hr className="border-t border-g2" />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('/admin/usuarios')}
                className="px-6 py-2 text-font-2-xs font-medium text-g7 border border-g3 rounded-lg hover:bg-g1 transition-colors"
              >
                CANCELAR
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 text-font-2-xs font-medium text-white bg-c6 rounded-lg hover:bg-c7 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'SALVANDO...' : 'SALVAR'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </MainLayout>
  );
};

export default UserForm;