// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { SidebarProvider } from './contexts/SidebarContext';
import Login from './pages/login/Login';
import ResetPassword from './pages/login/ResetPassword';
import Home from './pages/home/Home';
import Users from './pages/admin/Users';
import UserForm from './pages/admin/UserForm';
import Dashboard from './pages/dashboard/Dashboard';
import Calendar from './pages/calendar/Calendar';
import Configuracoes from './pages/configuracoes/Configuracoes';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SidebarProvider>
          <Routes>
            {/* Rotas públicas */}
            <Route path="/login" element={<Login />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            
            {/* Rotas */}
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/admin/usuarios" element={<Users />} />
            <Route path="/admin/usuarios/novo" element={<UserForm />} />
            <Route path="/admin/usuarios/editar/:id" element={<UserForm />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/calendario" element={<Calendar />} />
            <Route path="/configuracoes" element={<Configuracoes />} />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </SidebarProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;