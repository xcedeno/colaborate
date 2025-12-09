import { useEffect, useState } from 'react';
import io from 'socket.io-client';

// Conexión al backend (asegúrate de que el puerto sea el correcto)
const socket = io('http://localhost:5000', {
  transports: ['polling', 'websocket'], // Allow polling first, then upgrade
  withCredentials: false // Evitar problemas de cookies/auth extra
});

import Board from './components/Board';

function App() {
  return (
    <div className="App">
      <Board />
    </div>
  );
}

export default App;