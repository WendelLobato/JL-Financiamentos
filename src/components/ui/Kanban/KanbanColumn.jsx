// components/ui/Kanban/KanbanColumn.jsx
import { useDroppable } from '@dnd-kit/core';
import KanbanCard from './KanbanCard';

const KanbanColumn = ({ column, onUpdateLead }) => {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <div
      ref={setNodeRef}
      className={`
        flex-shrink-0 w-80 bg-gray-50 rounded-lg border
        ${isOver ? 'border-c6 border-2' : 'border-gray-200'}
        transition-colors duration-200
      `}
    >
      {/* HEADER DA COLUNA */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <h3 className="font-medium text-gray-900">{column.title}</h3>
            <div className="ml-2 bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
              {column.items.length}
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* LISTA DE CARDS */}
      <div className="p-4 space-y-3 min-h-[500px]">
        {column.items.map((lead) => (
          <KanbanCard 
            key={lead.id} 
            lead={lead}
            onUpdateLead={onUpdateLead}
          />
        ))}
        
        {/* MENSAGEM SE COLUNA VAZIA */}
        {column.items.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p>Nenhum lead nesta coluna</p>
            <p className="text-sm mt-1">Arraste leads para cá</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default KanbanColumn;