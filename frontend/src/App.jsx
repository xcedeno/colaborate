import { useEffect, useState } from 'react';
import io from 'socket.io-client';

// Conexión al backend (asegúrate de que el puerto sea el correcto)
const socket = io('http://localhost:5000', {
  transports: ['polling', 'websocket'], // Allow polling first, then upgrade
  withCredentials: false // Evitar problemas de cookies/auth extra
});

function App() {
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [lastMessage, setLastMessage] = useState(null);

  useEffect(() => {
    // Escuchar evento de conexión
    socket.on('connect', () => {
      setIsConnected(true);
      console.log("Conectado al WebSocket!");
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    // Escuchar evento personalizado 'pong_client'
    socket.on('pong_client', (data) => {
      setLastMessage(data.message);
    });

    // Limpieza al desmontar
    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('pong_client');
    };
  }, []);

  const sendPing = () => {
    socket.emit('ping_server', { some: 'data' });
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>🔌 Collaborate Real-Time Test</h1>

      <div style={{ fontSize: '2rem', margin: '20px' }}>
        Estado:
        <span style={{ color: isConnected ? 'green' : 'red', fontWeight: 'bold' }}>
          {isConnected ? ' CONECTADO 🟢' : ' DESCONECTADO 🔴'}
        </span>
      </div>

      <button onClick={sendPing} style={{ padding: '10px 20px', fontSize: '1.2rem', cursor: 'pointer' }}>
        Enviar PING al Servidor
      </button>

      {lastMessage && (
        <div style={{ marginTop: '20px', padding: '20px', background: '#f0f0f0' }}>
          <h3>Respuesta del Servidor:</h3>
          <p>{lastMessage}</p>
        </div>
      )}
    </div>
  );
}

export default App;