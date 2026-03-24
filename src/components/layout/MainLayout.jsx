// src/components/layout/MainLayout.jsx
import { useSidebar } from '../../contexts/SidebarContext';
import Sidebar from '../common/Sidebar/Sidebar';
import Header from "../common/Header/Header";

const MainLayout = ({ children }) => {
  const { isOpen } = useSidebar();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar fixa */}
      <Sidebar />
      
      {/* Header e conteúdo - ajustam conforme sidebar */}
      <div 
        className="transition-all duration-300 ease-in-out"
        style={{
          marginLeft: isOpen ? '12rem' : '5rem' // ALTERADO: 16rem → 12rem (192px)
        }}
      >
        <Header />
        <main className="p-4"> {/* p-4 = 16px de padding em todos os lados */}
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;