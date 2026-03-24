// src/components/ui/Modal/UserFormModal.jsx
import { useState, useEffect } from 'react';
import { X, Calendar, HelpCircle, ChevronDown, Eye, EyeOff } from 'lucide-react';

const UserFormModal = ({ isOpen, onClose, user, onSave }) => {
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
  const [isEditing, setIsEditing] = useState(false);

  // Opções de perfil
  const perfis = ['Administrador', 'Gerente Financeiro', 'Operador'];

  // Máscaras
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
    if (user) {
      setIsEditing(true);
      setFormData({
        nome: user.name || '',
        cpf: user.document || '',
        dataNascimento: user.birthDate || '',
        ddd: user.phone ? user.phone.match(/\d{2}/)?.[0] || '' : '',
        telefone: user.phone ? user.phone.replace(/\(\d{2}\)\s/, '') : '',
        email: user.email || '',
        username: user.username || '',
        perfil: user.role || 'Operador',
        senha: '',
        confirmarSenha: ''
      });
    } else {
      setIsEditing(false);
      setFormData({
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
    }
  }, [user]);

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
    
    const userData = {
      id: user?.id,
      name: formData.nome,
      document: formData.cpf,
      birthDate: formData.dataNascimento,
      phone: `(${formData.ddd}) ${formData.telefone}`,
      email: formData.email,
      username: formData.username,
      role: formData.perfil,
      status: user?.status || 'Ativo',
      avatar: formData.nome?.charAt(0).toUpperCase() || 'U',
      ...(formData.senha && { password: formData.senha })
    };
    
    onSave(userData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-3xl relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-6 border-b border-g2">
          <h2 className="text-font-1-l text-g9 font-semibold">
            {isEditing ? 'Editar Usuário' : 'Novo Usuário'}
          </h2>
          <button
            onClick={onClose}
            className="text-g5 hover:text-g7 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* SEÇÃO 1: DADOS PESSOAIS DO USUÁRIO */}
          <div className="mb-8">
            <h3 className="text-font-2-m font-semibold text-g9 mb-4">
              Dados pessoais do usuário
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Nome completo */}
              <div className="md:col-span-2">
                <label className="block text-font-2-xs text-g6 mb-1">
                  Nome completo <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => handleChange('nome', e.target.value)}
                  placeholder="Mikaela B. Bentes"
                  className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                    errors.nome ? 'border-red-500' : 'border-g3'
                  }`}
                />
                {errors.nome && (
                  <p className="text-font-2-xxs text-red-500 mt-1">{errors.nome}</p>
                )}
              </div>
              
              {/* CPF */}
              <div>
                <label className="block text-font-2-xs text-g6 mb-1">
                  CPF <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.cpf}
                  onChange={(e) => handleChange('cpf', e.target.value)}
                  placeholder="123.123.123-12"
                  maxLength={14}
                  className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                    errors.cpf ? 'border-red-500' : 'border-g3'
                  }`}
                />
                {errors.cpf && (
                  <p className="text-font-2-xxs text-red-500 mt-1">{errors.cpf}</p>
                )}
              </div>
              
              {/* Data de nascimento */}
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
                {errors.dataNascimento && (
                  <p className="text-font-2-xxs text-red-500 mt-1">{errors.dataNascimento}</p>
                )}
              </div>
              
              {/* DDD e Telefone */}
              <div className="grid grid-cols-3 gap-3">
                <div>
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
                  {errors.ddd && (
                    <p className="text-font-2-xxs text-red-500 mt-1">{errors.ddd}</p>
                  )}
                </div>
                <div className="col-span-2">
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
                  {errors.telefone && (
                    <p className="text-font-2-xxs text-red-500 mt-1">{errors.telefone}</p>
                  )}
                </div>
              </div>
              
              {/* Email */}
              <div className="md:col-span-2">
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
                {errors.email && (
                  <p className="text-font-2-xxs text-red-500 mt-1">{errors.email}</p>
                )}
              </div>
            </div>
          </div>

          {/* DIVIDER */}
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
                  placeholder="user_mikaelabBentes"
                  className={`w-full h-10 px-3 text-font-2-s text-g11 border rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5 ${
                    errors.username ? 'border-red-500' : 'border-g3'
                  }`}
                />
                {errors.username && (
                  <p className="text-font-2-xxs text-red-500 mt-1">{errors.username}</p>
                )}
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
                {errors.senha && (
                  <p className="text-font-2-xxs text-red-500 mt-1">{errors.senha}</p>
                )}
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
                {errors.confirmarSenha && (
                  <p className="text-font-2-xxs text-red-500 mt-1">{errors.confirmarSenha}</p>
                )}
              </div>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="my-6">
            <hr className="border-t border-g2" />
          </div>

          {/* FOOTER - AÇÕES */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-font-2-xs font-medium text-g7 border border-g3 rounded-lg hover:bg-g1 transition-colors"
            >
              CANCELAR
            </button>
            <button
              type="submit"
              className="px-6 py-2 text-font-2-xs font-medium text-white bg-c6 rounded-lg hover:bg-c7 transition-colors"
            >
              SALVAR
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserFormModal;