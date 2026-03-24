/*// src/pages/login/Login.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import logo from "../../assets/Images/JL_Logo.svg";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      setError('Por favor, preencha todos os campos');
      return;
    }
    
    if (!formData.email.includes('@')) {
      setError('Por favor, insira um email válido');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        if (formData.rememberMe) {
          console.log('Usuário escolheu permanecer logado');
        }
        
        const from = location.state?.from?.pathname || '/home';
        navigate(from, { replace: true });
      } else {
        setError(result.message || 'Credenciais inválidas');
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-c1 to-c2 flex flex-col justify-center sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-[41.25rem] lg:max-w-[35rem]">
        <div className="relative">
        
          <div className="absolute -top-8 lg:-top-6 left-1/2 transform -translate-x-1/2 z-10">
            <div className="w-12 h-20 lg:w-10 lg:h-16 flex items-center justify-center">
              <img
                src={logo}
                alt="JL Financiamentos"
                className="max-w-full max-h-full"
              />
            </div>
          </div>

         
          <div className="bg-g0 pt-[3.75rem] lg:pt-[3rem] pb-[5rem] px-6 shadow-sm rounded-lg sm:px-10 border border-g2 w-full max-w-[41.25rem] lg:max-w-[35rem]">
            
            <div className="text-center mb-[6.25rem] lg:mb-[5rem]">
              <h2 className="text-font-1-xl lg:text-font-1-l text-g9">Login</h2>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              
              <div className="mb-[3.75rem] lg:mb-[3rem]">
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-3 lg:py-2 border-b border-g4 focus:outline-none focus:border-c6 transition-colors bg-transparent text-font-1-l lg:text-font-1-m text-g11 placeholder-g5 placeholder-font-2-s disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Email"
                />
              </div>

            
              <div className="mb-[3.75rem] lg:mb-[3rem]">
                <label htmlFor="password" className="sr-only">Senha</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-3 lg:py-2 border-b border-g4 focus:outline-none focus:border-c6 transition-colors bg-transparent text-font-1-l lg:text-font-1-m text-g11 placeholder-g5 placeholder-font-2-s disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Senha"
                />
              </div>

              
              <div className="flex items-center justify-between">
                <div className="flex items-center mr-[5.625rem] lg:mr-[4.5rem]">
                  <input
                    id="remember-me"
                    name="rememberMe"
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    disabled={loading}
                    className="h-4 w-4 text-c6 focus:ring-c5 border-g4 rounded disabled:opacity-50"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-2 block text-font-2-s text-g8"
                  >
                    Permanecer logado
                  </label>
                </div>

                <div className="text-sm ml-[5.625rem] lg:ml-[4.5rem]">
                  <a
                    href="/reset-password"
                    className="text-c7 hover:text-c6 transition-colors text-font-2-s"
                  >
                    Esqueci a senha
                  </a>
                </div>
              </div>

              
              <div className="mt-[5.625rem] lg:mt-[4.5rem]">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 lg:py-2 px-4 border border-transparent rounded-md text-font-2-m-b text-g0 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-c5 ${
                    loading 
                      ? 'bg-c5 cursor-not-allowed' 
                      : 'bg-c7 hover:bg-c6'
                  }`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 text-white mr-2" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Entrando...
                    </div>
                  ) : (
                    'Log in'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;*/

// src/pages/login/Login.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import logo from "../../assets/Images/JL_Logo.svg";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    // Limpa erros quando o usuário começa a digitar
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validação básica dos campos
    if (!formData.email || !formData.password) {
      setError('Por favor, preencha todos os campos');
      return;
    }
    
    // Validação simples de email
    if (!formData.email.includes('@')) {
      setError('Por favor, insira um email válido');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      // Chama a função login do AuthContext
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        // Se "Permanecer logado" estiver marcado
        if (formData.rememberMe) {
          console.log('Usuário escolheu permanecer logado');
          // Aqui você pode implementar lógica adicional se necessário
        }
        
        // Redireciona para a página original ou para home
        const from = location.state?.from?.pathname || '/home';
        navigate(from, { replace: true });
      } else {
        setError(result.message || 'Credenciais inválidas');
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-c1 to-c2 flex flex-col justify-center sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-[41.25rem] lg:max-w-[35rem]">
        <div className="relative">
          {/* Logo */}
          <div className="absolute -top-8 lg:-top-6 left-1/2 transform -translate-x-1/2 z-10">
            <div className="w-12 h-20 lg:w-10 lg:h-16 flex items-center justify-center">
              <img
                src={logo}
                alt="JL Financiamentos"
                className="max-w-full max-h-full"
              />
            </div>
          </div>

          {/* Card de Login */}
          <div className="bg-g0 pt-[3.75rem] lg:pt-[3rem] pb-[5rem] px-6 shadow-sm rounded-lg sm:px-10 border border-g2 w-full max-w-[41.25rem] lg:max-w-[35rem]">
            
            {/* Título */}
            <div className="text-center mb-[6.25rem] lg:mb-[5rem]">
              <h2 className="text-font-1-xl lg:text-font-1-l text-g9">Login</h2>
            </div>

            {/* Mensagem de Erro */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Campo Email */}
              <div className="mb-[3.75rem] lg:mb-[3rem]">
                <label htmlFor="email" className="sr-only">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-3 lg:py-2 border-b border-g4 focus:outline-none focus:border-c6 transition-colors bg-transparent text-font-1-l lg:text-font-1-m text-g11 placeholder-g5 placeholder-font-2-s disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Email"
                />
              </div>

              {/* Campo Senha */}
              <div className="mb-[3.75rem] lg:mb-[3rem]">
                <label htmlFor="password" className="sr-only">Senha</label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  className="w-full px-3 py-3 lg:py-2 border-b border-g4 focus:outline-none focus:border-c6 transition-colors bg-transparent text-font-1-l lg:text-font-1-m text-g11 placeholder-g5 placeholder-font-2-s disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Senha"
                />
              </div>

              {/* Lembrar Senha e Esqueci Senha */}
              <div className="flex items-center justify-between">
                <div className="flex items-center mr-[5.625rem] lg:mr-[4.5rem]">
                  <input
                    id="remember-me"
                    name="rememberMe"
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    disabled={loading}
                    className="h-4 w-4 text-c6 focus:ring-c5 border-g4 rounded disabled:opacity-50"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-2 block text-font-2-s text-g8"
                  >
                    Permanecer logado
                  </label>
                </div>

                <div className="text-sm ml-[5.625rem] lg:ml-[4.5rem]">
                  <a
                    href="/reset-password"
                    className="text-c7 hover:text-c6 transition-colors text-font-2-s"
                  >
                    Esqueci a senha
                  </a>
                </div>
              </div>

              {/* Botão de Login */}
              <div className="mt-[5.625rem] lg:mt-[4.5rem]">
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 lg:py-2 px-4 border border-transparent rounded-md text-font-2-m-b text-g0 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-c5 ${
                    loading 
                      ? 'bg-c5 cursor-not-allowed' 
                      : 'bg-c7 hover:bg-c6'
                  }`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <svg className="animate-spin h-5 w-5 text-white mr-2" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Conectando...
                    </div>
                  ) : (
                    'Entrar'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;