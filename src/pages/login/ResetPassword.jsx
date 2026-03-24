import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/JL_Logo.svg";

function ResetPassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Limpa erro do campo quando usuário começa a digitar
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    if (!formData.password) {
      newErrors.password = "Senha é obrigatória";
    } else if (formData.password.length < 6) {
      newErrors.password = "Senha deve ter pelo menos 6 caracteres";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirmação de senha é obrigatória";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "As senhas não coincidem";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    
    if (Object.keys(formErrors).length === 0) {
      // Aqui você implementará a lógica de redefinição de senha
      console.log("Dados para redefinição:", formData);
      
      // Simulação de sucesso - redirecionar para login
      alert("Senha redefinida com sucesso!");
      navigate("/login");
    } else {
      setErrors(formErrors);
    }
  };

  const handleBackToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-c1 to-c2 flex flex-col justify-center sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-[41.25rem] lg:max-w-[35rem]">
        <div className="relative">
          {/* Ícone */}
          <div className="absolute -top-8 lg:-top-6 left-1/2 transform -translate-x-1/2 z-10">
            <div className="w-12 h-20 lg:w-10 lg:h-16 flex items-center justify-center">
              <img
                src={logo}
                alt="JL Financiamentos"
                className="max-w-full max-h-full"
              />
            </div>
          </div>

          {/* Card branco */}
          <div className="bg-g0 pt-[3.75rem] lg:pt-[3rem] pb-[5rem] px-6 shadow-sm rounded-lg sm:px-10 border border-g2 w-full max-w-[41.25rem] lg:max-w-[35rem]">
            
            {/* Título Redefinir Senha */}
            <div className="text-center mb-[6.25rem] lg:mb-[5rem]">
              <h2 className="text-font-1-xl lg:text-font-1-l text-g9">
                Redefinir Senha
              </h2>
              <p className="text-font-2-s text-g7 mt-2">
                Digite seu email e sua nova senha
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="mb-[3.75rem] lg:mb-[3rem]">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-3 py-3 lg:py-2 border-b focus:outline-none transition-colors bg-transparent text-font-1-l lg:text-font-1-m text-g11 placeholder-g5 placeholder-font-2-s ${
                    errors.email ? "border-red-500" : "border-g4 focus:border-c6"
                  }`}
                  placeholder="Email"
                />
                {errors.email && (
                  <p className="text-red-500 text-font-2-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Nova Senha Field */}
              <div className="mb-[3.75rem] lg:mb-[3rem]">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-3 py-3 lg:py-2 border-b focus:outline-none transition-colors bg-transparent text-font-1-l lg:text-font-1-m text-g11 placeholder-g5 placeholder-font-2-s ${
                    errors.password ? "border-red-500" : "border-g4 focus:border-c6"
                  }`}
                  placeholder="Nova Senha"
                />
                {errors.password && (
                  <p className="text-red-500 text-font-2-xs mt-1">{errors.password}</p>
                )}
              </div>

              {/* Confirmar Senha Field */}
              <div className="mb-[5.625rem] lg:mb-[4.5rem]">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full px-3 py-3 lg:py-2 border-b focus:outline-none transition-colors bg-transparent text-font-1-l lg:text-font-1-m text-g11 placeholder-g5 placeholder-font-2-s ${
                    errors.confirmPassword ? "border-red-500" : "border-g4 focus:border-c6"
                  }`}
                  placeholder="Confirmar Nova Senha"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-font-2-xs mt-1">{errors.confirmPassword}</p>
                )}
              </div>

              {/* Botões */}
              <div className="flex flex-col space-y-4">
                {/* Botão Redefinir Senha */}
                <button
                  type="submit"
                  className="w-full py-3 lg:py-2 px-4 border border-transparent rounded-md text-font-2-m-b text-g0 bg-c7 hover:bg-c6 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-c5 transition-colors"
                >
                  Redefinir Senha
                </button>

                {/* Botão Voltar para Login */}
                <button
                  type="button"
                  onClick={handleBackToLogin}
                  className="w-full py-3 lg:py-2 px-4 border border-g4 rounded-md text-font-2-m text-g7 hover:bg-g1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-g3 transition-colors"
                >
                  Voltar para Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;