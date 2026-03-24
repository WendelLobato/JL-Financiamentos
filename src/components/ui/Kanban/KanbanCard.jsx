// components/ui/Kanban/KanbanCard.jsx
import { useDraggable } from '@dnd-kit/core';

const KanbanCard = ({ lead }) => {
  const { 
    attributes, 
    listeners, 
    setNodeRef, 
    isDragging 
  } = useDraggable({
    id: lead.id,
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className={`
        bg-white p-4 rounded-lg border border-gray-200 
        shadow-sm cursor-grab active:cursor-grabbing
        ${isDragging ? 'opacity-50 rotate-3 shadow-lg' : ''}
        transition-all duration-150
      `}
      style={{
        touchAction: 'none', // Importante para mobile
      }}
    >
      {/* CONTEÚDO SIMPLES DO CARD (por enquanto) */}
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium text-gray-900 truncate">
          {lead.name || 'Lead Sem Nome'}
        </h4>
        <span className={`
          px-2 py-1 text-xs font-medium rounded-full
          ${getStatusColor(lead.status)}
        `}>
          {lead.status || 'novo'}
        </span>
      </div>
      
      <p className="text-sm text-gray-600 mb-2">
        {lead.description || 'Sem descrição'}
      </p>
      
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          {lead.value ? `R$ ${lead.value.toLocaleString('pt-BR')}` : 'Sem valor'}
        </span>
        <span>
          {lead.createdAt ? formatDate(lead.createdAt) : 'Data não informada'}
        </span>
      </div>
      
      {/* NÃO IMPLEMENTAR CLICK/MODAL AINDA */}
    </div>
  );
};

// Funções auxiliares básicas
const getStatusColor = (status) => {
  switch(status) {
    case 'novo': return 'bg-blue-100 text-blue-800';
    case 'contatado': return 'bg-yellow-100 text-yellow-800';
    case 'proposta': return 'bg-purple-100 text-purple-800';
    case 'aprovado': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const formatDate = (dateString) => {
  try {
    return new Date(dateString).toLocaleDateString('pt-BR');
  } catch {
    return 'Data inválida';
  }
};

export default KanbanCard;