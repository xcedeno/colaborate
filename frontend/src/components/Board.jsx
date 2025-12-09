import React, { useEffect, useState } from 'react';
import {
    DndContext,
    closestCorners,
    DragOverlay,
    PointerSensor,
    useSensor,
    useSensors
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import List from './List';
import Card from './Card';
import '../KanbanStyles.css';

const Board = () => {
    const [board, setBoard] = useState(null);
    const [activeId, setActiveId] = useState(null);

    const sensors = useSensors(useSensor(PointerSensor, {
        activationConstraint: { distance: 5 }
    }));

    useEffect(() => {
        fetch('http://localhost:5000/api/boards/1')
            .then(res => res.json())
            .then(data => setBoard(data))
            .catch(err => console.error(err));
    }, []);

    // --- LÓGICA DE BÚSQUEDA ---
    const findContainer = (id, currentLists) => {
        // Buscamos en las listas actuales (pasadas como argumento o del estado)
        const lists = currentLists || board?.lists;
        if (!lists) return null;

        if (lists.find(l => l.id.toString() === id)) return id;

        const list = lists.find(l => l.cards.find(c => c.id.toString() === id));
        return list ? list.id.toString() : null;
    };

    const handleDragStart = (event) => {
        setActiveId(event.active.id.toString());
    };

    // --- ARREGLO PRINCIPAL: handleDragOver (Movimiento entre columnas) ---
    const handleDragOver = (event) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id.toString();
        const overId = over.id.toString();

        // Nota: Usamos una función para obtener el contenedor basada en el estado previo
        // para evitar problemas de sincronización
        setBoard((prev) => {
            const activeContainer = findContainer(activeId, prev.lists);
            const overContainer = findContainer(overId, prev.lists);

            if (!activeContainer || !overContainer || activeContainer === activeContainer) {
                // Si no encontramos contenedores o son el mismo, no hacemos nada aquí
                // (El reordenamiento en la misma lista lo maneja DragEnd)
                if (activeContainer === overContainer) return prev;
            }

            const activeListIndex = prev.lists.findIndex(l => l.id.toString() === activeContainer);
            const overListIndex = prev.lists.findIndex(l => l.id.toString() === overContainer);

            if (activeListIndex === -1 || overListIndex === -1) return prev;

            // --- CLONACIÓN SEGURA (INMUTABILIDAD) ---
            // 1. Clonamos el array de listas
            const newLists = [...prev.lists];

            // 2. Clonamos las listas afectadas y sus arreglos de cartas
            const newActiveList = { ...newLists[activeListIndex], cards: [...newLists[activeListIndex].cards] };
            const newOverList = { ...newLists[overListIndex], cards: [...newLists[overListIndex].cards] };

            // 3. Encontramos la carta
            const activeCardIndex = newActiveList.cards.findIndex(c => c.id.toString() === activeId);

            // SEGURIDAD: Si por alguna razón no está, abortamos
            if (activeCardIndex === -1) return prev;

            // 4. Movemos la carta
            const [movedCard] = newActiveList.cards.splice(activeCardIndex, 1);

            // Verificación extra para evitar 'undefined'
            if (!movedCard) return prev;

            // Agregamos a la nueva lista (al final por defecto si estamos sobre el contenedor)
            // Opcional: Podríamos calcular el índice si estamos sobre otra carta, 
            // pero push() es más seguro para evitar el crash inicial.
            newOverList.cards.push(movedCard);

            // 5. Actualizamos el estado
            newLists[activeListIndex] = newActiveList;
            newLists[overListIndex] = newOverList;

            return { ...prev, lists: newLists };
        });
    };

    // --- handleDragEnd (Soltar y Reordenar) ---
    const handleDragEnd = (event) => {
        const { active, over } = event;
        const activeId = active.id.toString();
        const overId = over ? over.id.toString() : null;

        if (activeId !== overId && overId) {
            setBoard((prev) => {
                const activeContainer = findContainer(activeId, prev.lists);
                const overContainer = findContainer(overId, prev.lists);

                if (activeContainer && overContainer && activeContainer === overContainer) {
                    // Reordenar DENTRO de la misma lista
                    const listIndex = prev.lists.findIndex(l => l.id.toString() === activeContainer);
                    const newList = { ...prev.lists[listIndex], cards: [...prev.lists[listIndex].cards] };

                    const oldIndex = newList.cards.findIndex(c => c.id.toString() === activeId);
                    const newIndex = newList.cards.findIndex(c => c.id.toString() === overId);

                    newList.cards = arrayMove(newList.cards, oldIndex, newIndex);

                    const newLists = [...prev.lists];
                    newLists[listIndex] = newList;

                    return { ...prev, lists: newLists };
                }
                return prev;
            });
        }
        setActiveId(null);
    };

    if (!board) return <div style={{ color: 'white', padding: 20 }}>Cargando tablero...</div>;

    const activeCard = activeId
        ? board.lists.flatMap(l => l.cards).find(c => c.id.toString() === activeId)
        : null;

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
        >
            <h2 style={{ color: 'white', padding: '0 20px' }}>{board.title}</h2>
            <div className="board-container">
                {board.lists.map(list => (
                    <List key={list.id} list={list} />
                ))}
            </div>

            <DragOverlay>
                {activeCard ? <Card card={activeCard} /> : null}
            </DragOverlay>
        </DndContext>
    );
};

export default Board;