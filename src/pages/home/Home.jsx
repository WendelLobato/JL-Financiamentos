// src/pages/home/Home.jsx
import { useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import MainLayout from '../../components/layout/MainLayout';
import KanbanBoard from '../../components/ui/Kanban/KanbanBoard';

const Home = () => {
  const { user } = useAuth();
  
  useEffect(() => {
    console.log('🏠 Home.jsx: Componente carregado');
  }, []);
  
  return (
    <MainLayout>
      <div className="p-4">
        {/* CABEÇALHO COM BOAS-VINDAS */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-font-1-xl text-g9">Painel de Leads</h1>
              <p className="text-font-2-s text-g6 mt-2">
                Bem-vindo, <span className="font-semibold text-c6">{user?.name || 'Usuário'}</span>! 
                Gerencie seus leads de financiamento.
              </p>
            </div>
            
            {/* DATA ATUAL COM INFO DE ATUALIZAÇÃO */}
            <div className="text-right">
              <div className="text-font-2-xs text-g5">Hoje é</div>
              
              {/* Data - 4px abaixo de "Hoje é" */}
              <div className="text-font-2-s font-semibold text-g9 mt-1">
                {new Date().toLocaleDateString('pt-BR', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long',
                  year: 'numeric'
                })}
              </div>
              
              {/* Informação de atualização - 8px abaixo da data */}
              <div className="text-font-2-xs text-g5 mt-2">
                Atualizado: {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        </div>
        
        {/* CARDS DE ESTATÍSTICAS COM BARRAS DE PROGRESSO - 5 CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mb-8">
          {/* Card 1: Total de fichas - 100% (verde) */}
          <div className="bg-[#ffffff] rounded-xl border border-gray-200 shadow-sm">
            <div className="pt-5 pb-5 pl-6 pr-6 text-center">
              <p className="text-font-2-xs-b text-g7">Total de fichas</p>
              <p className="text-font-2-xl text-g9 mt-3">47</p>
              
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-green-500 rounded-full" 
                    style={{ width: '100%' }}
                  ></div>
                </div>
                <span className="text-font-2-xxs text-green-600">100%</span>
              </div>
              
              <p className="text-font-2-xs text-g7 mt-3">+12% em relação ao mês passado</p>
            </div>
          </div>
          
          {/* Card 2: Valor em Andamento - 75% (azul) */}
          <div className="bg-[#ffffff] rounded-xl border border-gray-200 shadow-sm">
            <div className="pt-5 pb-5 pl-6 pr-6 text-center">
              <p className="text-font-2-xs-b text-g7">Valor em Andamento</p>
              <p className="text-font-2-xl text-g9 mt-3">R$ 2,4M</p>
              
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full" 
                    style={{ width: '75%' }}
                  ></div>
                </div>
                <span className="text-font-2-xxs text-blue-600">75%</span>
              </div>
              
              <p className="text-font-2-xs text-g7 mt-3">8 propostas acima de R$ 200k</p>
            </div>
          </div>
          
          {/* Card 3: Ticket médio - 90% (azul) */}
          <div className="bg-[#ffffff] rounded-xl border border-gray-200 shadow-sm">
            <div className="pt-5 pb-5 pl-6 pr-6 text-center">
              <p className="text-font-2-xs-b text-g7">Ticket médio</p>
              <p className="text-font-2-xl text-g9 mt-3">R$ 51k</p>
              
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full" 
                    style={{ width: '90%' }}
                  ></div>
                </div>
                <span className="text-font-2-xxs text-blue-600">90%</span>
              </div>
              
              <p className="text-font-2-xs text-g7 mt-3">Média dos últimos 30 dias</p>
            </div>
          </div>
          
          {/* Card 4: Taxa de conversão - 45% (azul) */}
          <div className="bg-[#ffffff] rounded-xl border border-gray-200 shadow-sm">
            <div className="pt-5 pb-5 pl-6 pr-6 text-center">
              <p className="text-font-2-xs-b text-g7">Taxa de conversão</p>
              <p className="text-font-2-xl text-g9 mt-3">68%</p>
              
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full" 
                    style={{ width: '45%' }}
                  ></div>
                </div>
                <span className="text-font-2-xxs text-blue-600">45%</span>
              </div>
              
              <p className="text-font-2-xs text-g7 mt-3">Acima da média do setor (52%)</p>
            </div>
          </div>
          
          {/* Card 5: Tempo médio por ficha - 30% (azul) */}
          <div className="bg-[#ffffff] rounded-xl border border-gray-200 shadow-sm">
            <div className="pt-5 pb-5 pl-6 pr-6 text-center">
              <p className="text-font-2-xs-b text-g7">Tempo médio por ficha</p>
              <p className="text-font-2-xl text-g9 mt-3">14d</p>
              
              <div className="mt-3 flex items-center gap-2">
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full" 
                    style={{ width: '30%' }}
                  ></div>
                </div>
                <span className="text-font-2-xxs text-blue-600">30%</span>
              </div>
              
              <p className="text-font-2-xs text-g7 mt-3">Desde primeiro contato</p>
            </div>
          </div>
        </div>

        {/* LINHA DIVISÓRIA - 32px abaixo dos cards */}
        <div className="mb-10 mt-12"> {/* mt-32 = 128px abaixo dos cards, mb-10 = 40px acima do botão */}
          <hr className="border-t border-g2" />
        </div>
        
        {/* BOTÃO NOVO LEAD E KANBAN */}
        <div className="mb-8">
          <KanbanBoard />
        </div>
        
        {/* AÇÕES RÁPIDAS */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
          <h3 className="text-font-1-m-b text-g9 mb-4">Ações Rápidas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-white p-4 rounded-lg border border-gray-200 hover:border-c5 hover:shadow-md transition-all text-left">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-c6">➕</span>
                </div>
                <div>
                  <p className="text-font-2-s font-medium text-g9">Novo Lead</p>
                  <p className="text-font-2-xs text-g6">Adicionar novo cliente</p>
                </div>
              </div>
            </button>
            
            <button className="bg-white p-4 rounded-lg border border-gray-200 hover:border-c5 hover:shadow-md transition-all text-left">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600">📤</span>
                </div>
                <div>
                  <p className="text-font-2-s font-medium text-g9">Enviar Proposta</p>
                  <p className="text-font-2-xs text-g6">Gerar nova proposta</p>
                </div>
              </div>
            </button>
            
            <button className="bg-white p-4 rounded-lg border border-gray-200 hover:border-c5 hover:shadow-md transition-all text-left">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-purple-600">📊</span>
                </div>
                <div>
                  <p className="text-font-2-s font-medium text-g9">Relatório</p>
                  <p className="text-font-2-xs text-g6">Gerar relatório mensal</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;