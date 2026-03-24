// src/components/common/Sidebar/Sidebar.jsx
import { useState, useEffect } from 'react';
import { useSidebar } from '../../../contexts/SidebarContext';
import { useAuth } from '../../../contexts/AuthContext';
import { useLocation, NavLink } from 'react-router-dom';

const Sidebar = () => {
  const { isOpen } = useSidebar();
  const { user } = useAuth();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState('home');

  useEffect(() => {
    const path = location.pathname;
    if (path === '/' || path === '/home') {
      setActiveItem('home');
    } else if (path.includes('/dashboard')) {
      setActiveItem('dashboard');
    } else if (path.includes('/admin/usuarios')) {
      setActiveItem('admin');
    } else if (path.includes('/calendario')) {
      setActiveItem('calendario');
    } else if (path.includes('/configuracoes')) {
      setActiveItem('configuracoes');
    }
  }, [location]);

  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠', path: '/' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { id: 'admin', label: 'Administração de Usuários', icon: '👥', path: '/admin/usuarios' },
    { id: 'calendario', label: 'Calendário', icon: '📅', path: '/calendario' },
    { id: 'configuracoes', label: 'Configurações', icon: '⚙️', path: '/configuracoes' },
  ];

  return (
    <aside 
      className={`${
        isOpen ? 'w-48' : 'w-20'
      } transition-all duration-300 ease-in-out fixed left-0 top-0 h-screen`}
      style={{
        backgroundColor: '#9E080F',
        color: '#FFFFFF',
        boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)',
        zIndex: 40
      }}
    >
      {/* LOGO */}
      <div className="p-4 border-b border-red-800">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center">
            <span className="text-red-600 font-bold text-2xl">JL</span>
          </div>
          
          {isOpen && (
            <div className="text-center">
              <h2 className="text-base font-bold text-white">JL Financiamentos</h2>
              <p className="text-xs text-red-200 mt-1">Painel Administrativo</p>
            </div>
          )}
        </div>
      </div>

      {/* MENU */}
      <nav className="p-3">
        <ul className="space-y-1.5">
          {menuItems.map((item) => (
            <li key={item.id}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) => {
                  const baseClasses = `w-full flex items-center ${
                    isOpen ? 'justify-start px-3 py-2.5' : 'justify-center py-3'
                  } rounded-lg transition-all`;
                  
                  if (isActive) {
                    return `${baseClasses} bg-c6 text-c11`;
                  } else {
                    return `${baseClasses} hover:bg-red-700 text-red-100`;
                  }
                }}
                style={{ borderRadius: '5px' }}
                title={!isOpen ? item.label : ''}
                onClick={() => setActiveItem(item.id)}
              >
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                {isOpen && (
                  <>
                    {item.id === 'admin' ? (
                      // ADMINISTRAÇÃO DE USUÁRIOS - com quebra de linha
                      <span className="ml-2 text-sm font-medium whitespace-normal break-words leading-tight max-w-[120px]">
                        {item.label}
                      </span>
                    ) : (
                      // DEMAIS ITENS - sem quebra de linha
                      <span className="ml-2 text-sm font-medium whitespace-nowrap">
                        {item.label}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* RODAPÉ COM USUÁRIO */}
      <div className="absolute bottom-0 w-full p-3 border-t border-red-800 bg-[#9E080F]">
        <div className="h-px bg-red-800 mb-3"></div>
        
        <div className={`flex items-center ${isOpen ? 'justify-start' : 'justify-center'}`}>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            {user?.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-full h-full rounded-full"
              />
            ) : (
              <span className="text-red-600 font-bold text-base">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            )}
          </div>
          
          {isOpen && user && (
            <div className="ml-2 flex-1 min-w-0">
              <p className="text-sm font-medium text-white whitespace-nowrap overflow-hidden text-ellipsis">
                {user.name || 'Usuário'}
              </p>
              <p className="text-xs text-red-200 whitespace-nowrap overflow-hidden text-ellipsis">
                {user.userType === 'ADMIN' ? 'Administrador' : 
                 user.userType === 'USER' ? 'Usuário' : 
                 user.cargo || 'Cargo'}
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;