// components/ui/Kanban/KanbanBoard.jsx
import { useState } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import KanbanColumn from './KanbanColumn';

// DADOS MOCKADOS (remover depois quando tiver backend)
const mockLeads = [
  { id: '1', name: 'João Silva', status: 'novo', value: 50000, description: 'Financiamento imobiliário', createdAt: '2024-01-15' },
  { id: '2', name: 'Maria Santos', status: 'novo', value: 25000, description: 'Financiamento veicular', createdAt: '2024-01-16' },
  { id: '3', name: 'Carlos Oliveira', status: 'contatado', value: 100000, description: 'Financiamento empresarial', createdAt: '2024-01-14' },
  { id: '4', name: 'Ana Costa', status: 'proposta', value: 75000, description: 'Refinanciamento', createdAt: '2024-01-13' },
  { id: '5', name: 'Pedro Almeida', status: 'aprovado', value: 150000, description: 'Financiamento rural', createdAt: '2024-01-10' },
];

const KanbanBoard = () => {
  // 1. Configurar sensores para drag & drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px de movimento antes de iniciar drag
      },
    })
  );

  // 2. Estado do board
  const [columns, setColumns] = useState(() => {
    // Organizar leads mockados por status
    const organized = {
      todo: { 
        id: 'todo', 
        title: 'Novos', 
        items: mockLeads.filter(lead => lead.status === 'novo') 
      },
      contacted: { 
        id: 'contacted', 
        title: 'Contatados', 
        items: mockLeads.filter(lead => lead.status === 'contatado') 
      },
      proposal: { 
        id: 'proposal', 
        title: 'Propostas', 
        items: mockLeads.filter(lead => lead.status === 'proposta') 
      },
      approved: { 
        id: 'approved', 
        title: 'Aprovados', 
        items: mockLeads.filter(lead => lead.status === 'aprovado') 
      },
    };
    return organized;
  });

  // 3. Estado para card ativo (sendo arrastado)
  const [activeId, setActiveId] = useState(null);

  // 4. Lógica quando drag termina
  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveId(null);
      return;
    }

    // Se arrastou para uma coluna diferente
    if (active.id !== over.id) {
      const leadId = active.id;
      const newColumnId = over.id;
      
      console.log(`Movendo lead ${leadId} para coluna ${newColumnId}`);
      
      // Atualizar estado local
      setColumns(prevColumns => {
        const newColumns = { ...prevColumns };
        let movedLead = null;
        
        // Remover lead da coluna atual
        Object.keys(newColumns).forEach(columnId => {
          const column = newColumns[columnId];
          const leadIndex = column.items.findIndex(item => item.id === leadId);
          
          if (leadIndex > -1) {
            // Remover e guardar o lead
            [movedLead] = column.items.splice(leadIndex, 1);
          }
        });
        
        // Adicionar na nova coluna
        if (movedLead && newColumns[newColumnId]) {
          // Atualizar status baseado na coluna
          movedLead.status = getStatusByColumn(newColumnId);
          newColumns[newColumnId].items.push(movedLead);
        }
        
        return newColumns;
      });
    }
    
    setActiveId(null);
  };

  // 5. Função para atualizar lead (para usar depois com modal)
  const handleUpdateLead = (updatedLead) => {
    console.log('Lead atualizado (implementar depois):', updatedLead);
    // Aqui você vai implementar a lógica de atualização
  };

  // 6. Função para adicionar novo lead
  const handleAddLead = () => {
    const newLead = {
      id: Date.now().toString(),
      name: 'Novo Lead',
      status: 'novo',
      value: 0,
      description: 'Descrição do novo lead',
      createdAt: new Date().toISOString().split('T')[0],
    };
    
    setColumns(prev => ({
      ...prev,
      todo: {
        ...prev.todo,
        items: [...prev.todo.items, newLead]
      }
    }));
  };

  return (
    <div className="space-y-6">
      {/* BOTÃO PARA ADICIONAR LEAD (simulado) */}
      <div className="flex justify-between items-center">
        <button
          onClick={handleAddLead}
          className="px-6 py-3 bg-c7 text-white font-medium rounded-lg hover:bg-c6 transition-colors shadow-sm"
        >
          + Novo Lead
        </button>
        
        <div className="text-sm text-gray-500">
          Total: {Object.values(columns).reduce((sum, col) => sum + col.items.length, 0)} leads
        </div>
      </div>

      {/* BOARD KANBAN */}
      <div className="relative">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={(event) => {
            console.log('Drag started:', event.active.id);
            setActiveId(event.active.id);
          }}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setActiveId(null)}
        >
          <div className="flex space-x-6 overflow-x-auto pb-6">
            {Object.values(columns).map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                onUpdateLead={handleUpdateLead}
              />
            ))}
          </div>
          
          {/* OVERLAY durante drag */}
          <DragOverlay dropAnimation={null}>
            {activeId ? (
              <div className="bg-white p-4 rounded-lg border-2 border-c6 shadow-xl opacity-90 rotate-3">
                <div className="font-medium">Arrastando lead...</div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* INSTRUÇÕES PARA O USUÁRIO */}
      <div className="text-sm text-gray-500 border-t pt-4">
        <p>💡 <strong>Como usar:</strong> Arraste os cards entre colunas para alterar o status.</p>
        <p className="mt-1">Aguarde, em breve você poderá clicar nos cards para editar detalhes.</p>
      </div>
    </div>
  );
};

// Função auxiliar para mapear coluna → status
const getStatusByColumn = (columnId) => {
  const mapping = {
    'todo': 'novo',
    'contacted': 'contatado',
    'proposal': 'proposta',
    'approved': 'aprovado',
  };
  return mapping[columnId] || 'novo';
};

export default KanbanBoard;