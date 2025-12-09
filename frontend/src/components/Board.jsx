import React, { useEffect, useState } from 'react';
import List from './List';
import '../KanbanStyles.css';

const Board = () => {
    const [board, setBoard] = useState(null);

    useEffect(() => {
        // Fetch del tablero ID 1 (el que creamos con /init)
        fetch('http://localhost:5000/api/boards/1')
            .then(res => res.json())
            .then(data => setBoard(data))
            .catch(err => console.error("Error cargando tablero:", err));
    }, []);

    if (!board) return <div style={{ color: 'white', padding: 20 }}>Cargando tablero...</div>;

    return (
        <div>
            <h2 style={{ color: 'white', padding: '0 20px', margin: '15px 0' }}>{board.title}</h2>
            <div className="board-container">
                {board.lists.map(list => (
                    <List key={list.id} list={list} />
                ))}
            </div>
        </div>
    );
};

export default Board;