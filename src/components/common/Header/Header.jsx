// src/components/common/Header/Header.jsx
import { useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import UserMenu from './UserMenu';

const Header = () => {
  const { user } = useAuth();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      {/* REDUZI PARA py-1 (4px top/bottom) */}
      <div className="px-6 py-1">
        <div className="flex justify-between items-center">
          {/* LADO ESQUERDO: APENAS TÍTULO (sem botão) */}
          <div className="flex items-center">
            <div>
              {/* TÍTULO COM FONTE text-font-1-m E COR g9 */}
              <h1 className="text-font-1-l text-g9">
                Painel Administrativo
              </h1>
              {/* DATA - ajustei margem mínima */}
              <p className="text-font-2-xs text-g6">
                {new Date().toLocaleDateString('pt-BR', { 
                  day: '2-digit', 
                  month: '2-digit', 
                  year: 'numeric' 
                })}
              </p>
            </div>
          </div>
          
          {/* LADO DIREITO: USUÁRIO */}
          <div className="flex items-center space-x-4">
            <UserMenu user={user} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;