// src/pages/admin/Users.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import UserDetailsModal from '../../components/ui/Modal/UserDetailsModal';

// Dados mockados - 10 USUÁRIOS COM DADOS COMPLETOS
const MOCK_USERS = [
  { 
    id: 1, 
    name: 'João Silva', 
    role: 'Administrador', 
    phone: '(11) 98765-4321', 
    status: 'Ativo', 
    avatar: 'JS',
    username: 'joao.silva',
    document: '123.456.789-00',
    createdAt: '15/01/2024',
    birthDate: '15/05/1985',
    lastModifiedBy: 'sistema',
    lastModifiedAt: '10/03/2024',
    email: 'joao.silva@jlfinanciamentos.com.br'
  },
  { 
    id: 2, 
    name: 'Maria Santos', 
    role: 'Operador', 
    phone: '(11) 91234-5678', 
    status: 'Ativo', 
    avatar: 'MS',
    username: 'maria.santos',
    document: '234.567.890-11',
    createdAt: '20/01/2024',
    birthDate: '22/08/1990',
    lastModifiedBy: 'joao.silva',
    lastModifiedAt: '05/03/2024',
    email: 'maria.santos@jlfinanciamentos.com.br'
  },
  { 
    id: 3, 
    name: 'Pedro Costa', 
    role: 'Gerente Financeiro', 
    phone: '(11) 99876-5432', 
    status: 'Bloqueado', 
    avatar: 'PC',
    username: 'pedro.costa',
    document: '345.678.901-22',
    createdAt: '10/02/2024',
    birthDate: '03/12/1982',
    lastModifiedBy: 'admin_sistema',
    lastModifiedAt: '01/03/2024',
    email: 'pedro.costa@jlfinanciamentos.com.br'
  },
  { 
    id: 4, 
    name: 'Ana Oliveira', 
    role: 'Operador', 
    phone: '(11) 95544-3322', 
    status: 'Ativo', 
    avatar: 'AO',
    username: 'ana.oliveira',
    document: '456.789.012-33',
    createdAt: '25/02/2024',
    birthDate: '10/03/1995',
    lastModifiedBy: 'maria.santos',
    lastModifiedAt: '15/03/2024',
    email: 'ana.oliveira@jlfinanciamentos.com.br'
  },
  { 
    id: 5, 
    name: 'Carlos Souza', 
    role: 'Administrador', 
    phone: '(11) 97788-9966', 
    status: 'Ativo', 
    avatar: 'CS',
    username: 'carlos.souza',
    document: '567.890.123-44',
    createdAt: '05/03/2024',
    birthDate: '27/07/1988',
    lastModifiedBy: 'joao.silva',
    lastModifiedAt: '20/03/2024',
    email: 'carlos.souza@jlfinanciamentos.com.br'
  },
  { 
    id: 6, 
    name: 'Fernanda Lima', 
    role: 'Operador', 
    phone: '(11) 94455-6677', 
    status: 'Bloqueado', 
    avatar: 'FL',
    username: 'fernanda.lima',
    document: '678.901.234-55',
    createdAt: '12/02/2024',
    birthDate: '18/11/1992',
    lastModifiedBy: 'admin_sistema',
    lastModifiedAt: '18/02/2024',
    email: 'fernanda.lima@jlfinanciamentos.com.br'
  },
  { 
    id: 7, 
    name: 'Roberto Alves', 
    role: 'Gerente Financeiro', 
    phone: '(11) 93322-1144', 
    status: 'Ativo', 
    avatar: 'RA',
    username: 'roberto.alves',
    document: '789.012.345-66',
    createdAt: '18/02/2024',
    birthDate: '05/09/1979',
    lastModifiedBy: 'carlos.souza',
    lastModifiedAt: '12/03/2024',
    email: 'roberto.alves@jlfinanciamentos.com.br'
  },
  { 
    id: 8, 
    name: 'Juliana Mendes', 
    role: 'Operador', 
    phone: '(11) 96677-8899', 
    status: 'Ativo', 
    avatar: 'JM',
    username: 'juliana.mendes',
    document: '890.123.456-77',
    createdAt: '22/02/2024',
    birthDate: '14/04/1998',
    lastModifiedBy: 'maria.santos',
    lastModifiedAt: '08/03/2024',
    email: 'juliana.mendes@jlfinanciamentos.com.br'
  },
  { 
    id: 9, 
    name: 'Ricardo Ferreira', 
    role: 'Administrador', 
    phone: '(11) 98877-6655', 
    status: 'Ativo', 
    avatar: 'RF',
    username: 'ricardo.ferreira',
    document: '901.234.567-88',
    createdAt: '28/01/2024',
    birthDate: '30/06/1983',
    lastModifiedBy: 'joao.silva',
    lastModifiedAt: '25/02/2024',
    email: 'ricardo.ferreira@jlfinanciamentos.com.br'
  },
  { 
    id: 10, 
    name: 'Patrícia Nogueira', 
    role: 'Operador', 
    phone: '(11) 95566-7788', 
    status: 'Bloqueado', 
    avatar: 'PN',
    username: 'patricia.nogueira',
    document: '012.345.678-99',
    createdAt: '15/03/2024',
    birthDate: '25/01/1993',
    lastModifiedBy: 'admin_sistema',
    lastModifiedAt: '22/03/2024',
    email: 'patricia.nogueira@jlfinanciamentos.com.br'
  }
];

const Users = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState(MOCK_USERS);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const normalizeText = (text) => {
    if (!text) return '';
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '');
  };

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredUsers(MOCK_USERS);
      return;
    }

    const normalizedSearch = normalizeText(searchTerm);
    
    const filtered = MOCK_USERS.filter(user => {
      const normalizedName = normalizeText(user.name);
      const normalizedRole = normalizeText(user.role);
      const normalizedPhone = normalizeText(user.phone);
      const normalizedStatus = normalizeText(user.status);
      const normalizedUsername = normalizeText(user.username);
      const normalizedEmail = normalizeText(user.email);
      
      return (
        normalizedName.includes(normalizedSearch) ||
        normalizedRole.includes(normalizedSearch) ||
        normalizedPhone.includes(normalizedSearch) ||
        normalizedStatus.includes(normalizedSearch) ||
        normalizedUsername.includes(normalizedSearch) ||
        normalizedEmail.includes(normalizedSearch)
      );
    });
    
    setFilteredUsers(filtered);
  }, [searchTerm]);

  const handleOpenModal = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleOpenFormModal = () => {
    navigate('/admin/usuarios/novo');
  };

  return (
    <MainLayout>
      <div className="p-4">
        <div className="mb-2">
          <p className="text-font-2-xs text-g5">
            Configurações {'>'} Usuários
          </p>
        </div>

        <div className="flex justify-between items-center mb-4">
          <h1 className="text-font-1-xl text-g9">Usuários</h1>
          
          <div className="flex items-center gap-3">
            <div className="w-80">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Faça uma busca geral"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full h-10 pl-4 pr-8 text-font-2-xs text-g11 border border-g3 rounded-lg focus:outline-none focus:border-c6 transition-colors placeholder:text-g5"
                  autoFocus
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-g5 hover:text-g7 transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
            
            <button 
              onClick={handleOpenFormModal}
              className="h-10 px-4 text-font-2-xs font-medium text-white bg-c6 rounded-lg hover:bg-c7 transition-colors whitespace-nowrap"
            >
              ADICIONAR
            </button>
          </div>
        </div>

        <div className="mb-4">
          <hr className="border-t border-g2" />
        </div>

        <div className="flex justify-between items-center mb-4">
          <div className="text-font-2-xs text-g5">
            {filteredUsers.length} {filteredUsers.length === 1 ? 'usuário encontrado' : 'usuários encontrados'}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm relative mt-6"
            >
              <button
                onClick={() => handleOpenModal(user)}
                className="absolute top-3 right-3 text-g6 hover:text-c6 transition-colors z-20"
                title="Ver detalhes"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="6" r="2" />
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="12" cy="18" r="2" />
                </svg>
              </button>

              <div className="absolute left-1/2 transform -translate-x-1/2 -top-8 z-10">
                <div 
                  className="w-20 h-20 bg-c1 rounded-full flex items-center justify-center border-2 border-white"
                  style={{
                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.25)'
                  }}
                >
                  <span className="text-font-2-l text-c7 font-semibold">
                    {user.avatar}
                  </span>
                </div>
              </div>

              <div className="pt-14 pb-5 px-6 text-center">
                <div className="flex justify-center mb-3 relative z-30">
                  <span className={`inline-block px-3 py-1 text-font-2-xxs font-medium rounded-full ${
                    user.status === 'Ativo' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {user.status}
                  </span>
                </div>

                <h3 className="text-font-2-m font-semibold text-g9 mb-1">
                  {user.name}
                </h3>

                <p className="text-font-2-xs text-g7 mb-2">
                  {user.role}
                </p>

                <p className="text-font-2-xs text-g5">
                  {user.phone}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredUsers.length === 0 && searchTerm && (
          <div className="text-center py-12">
            <p className="text-font-2-m text-g6 mb-2">Nenhum usuário encontrado</p>
            <p className="text-font-2-xs text-g5">
              Tente buscar por nome, cargo, status, username, email ou telefone
            </p>
          </div>
        )}

        <UserDetailsModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          user={selectedUser}
        />
      </div>
    </MainLayout>
  );
};

export default Users;