// src/components/ui/Modal/UserDetailsModal.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Lock, Edit, Briefcase, IdCard, Phone, Cake, User, Calendar, UserCheck, Calendar as CalendarIcon } from 'lucide-react';

const UserDetailsModal = ({ isOpen, onClose, user }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !user) return null;

  const handleEdit = () => {
    onClose();
    navigate(`/admin/usuarios/editar/${user.id}`);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pb-6 px-8">
          {/* HEADER - Avatar flutuante */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -top-16 z-10">
            <div 
              className="w-40 h-40 bg-c1 rounded-full flex items-center justify-center border-4 border-white shadow-lg"
              style={{
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.25)'
              }}
            >
              <span className="text-font-1-xxl text-c7 font-semibold">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
          </div>

          {/* BADGE DE STATUS */}
          <div className="absolute top-4 left-6">
            <span className="inline-block px-4 py-2 text-font-2-xs font-medium rounded-full bg-green-100 text-green-700">
              {user.status || 'Ativo'}
            </span>
          </div>

          {/* BOTÃO FECHAR */}
          <button
            onClick={onClose}
            className="absolute top-4 right-6 text-g5 hover:text-g7 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* NOME DO USUÁRIO */}
          <div className="text-center pt-[112px] mt-0 mb-8">
            <h2 className="text-font-1-l text-g9 font-semibold">
              {user.name || 'Usuário'}
            </h2>
          </div>

          {/* SEÇÃO: DADOS PESSOAIS */}
          <div className="mb-6">
            <h3 className="text-font-2-m font-semibold text-g9 mb-4">
              Dados pessoais
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-g5" />
                <span className="text-font-2-s text-g9">{user.role || 'Operador'}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <IdCard className="w-5 h-5 text-g5" />
                <span className="text-font-2-s text-g9">{user.document || '123.123.123-12'}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-g5" />
                <span className="text-font-2-s text-g9">{user.phone || '(00) 0 0000-0000'}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Cake className="w-5 h-5 text-g5" />
                <span className="text-font-2-s text-g9">{user.birthDate || '00/00/0000'}</span>
              </div>
              
              <div className="flex items-center gap-3 sm:col-span-2">
                <User className="w-5 h-5 text-g5 flex-shrink-0" />
                <span className="text-font-2-s text-g9 break-all">{user.email || 'usuario@email.com'}</span>
              </div>
            </div>
          </div>

          {/* DIVIDER */}
          <div className="my-6">
            <hr className="border-t border-g2" />
          </div>

          {/* SEÇÃO: ÚLTIMAS ALTERAÇÕES */}
          <div className="mb-8">
            <h3 className="text-font-2-m font-semibold text-g9 mb-4">
              Últimas alterações
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <UserCheck className="w-5 h-5 text-g5" />
                  <span className="absolute -top-1 -right-2 text-[10px] text-g5">?</span>
                </div>
                <span className="text-font-2-s text-g9">{user.lastModifiedBy || 'user_admin'}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <CalendarIcon className="w-5 h-5 text-g5" />
                <span className="text-font-2-s text-g9">{user.lastModifiedAt || '00/00/0000'}</span>
              </div>
            </div>
          </div>

          {/* FOOTER - AÇÕES */}
          <div className="flex justify-end gap-3 pt-4 border-t border-g2">
            <button className="flex items-center gap-2 px-4 py-2 text-font-2-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
              <Trash2 className="w-4 h-4" />
              EXCLUIR
            </button>
            
            <button className="flex items-center gap-2 px-4 py-2 text-font-2-xs font-medium text-yellow-700 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors">
              <Lock className="w-4 h-4" />
              BLOQUEAR
            </button>
            
            <button 
              onClick={handleEdit}
              className="flex items-center gap-2 px-5 py-2 text-font-2-xs font-medium text-white bg-c6 rounded-lg hover:bg-c7 transition-colors"
            >
              <Edit className="w-4 h-4" />
              EDITAR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsModal;