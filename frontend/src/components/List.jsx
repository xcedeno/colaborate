import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Card from './Card';
import { useDroppable } from '@dnd-kit/core';

const List = ({ list }) => {
  // Hacemos que toda la lista sea una zona donde se puede soltar
  const { setNodeRef } = useDroppable({
    id: list.id.toString()
  });

  return (
    <div className="list-container">
      <div className="list-header">{list.title}</div>

      {/* Contexto de ordenamiento vertical para las tarjetas */}
      <SortableContext
        id={list.id.toString()}
        items={list.cards.map(c => c.id.toString())}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef} style={{ minHeight: '100px', flexGrow: 1 }}>
          {list.cards.map(card => (
            <Card key={card.id} card={card} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
};

export default List;