// src/contexts/SidebarContext.jsx (VERSÃO SIMPLIFICADA)
import { createContext, useState, useContext } from 'react';

const SidebarContext = createContext({});

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  return context;
};

export const SidebarProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);

  const value = {
    isOpen,
    toggleSidebar: () => setIsOpen(!isOpen),
    openSidebar: () => setIsOpen(true),
    closeSidebar: () => setIsOpen(false)
  };

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  );
};