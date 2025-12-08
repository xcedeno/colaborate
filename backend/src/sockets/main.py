from src.extensions import socketio
from flask import request

@socketio.on('connect')
def handle_connect():
    print(f"🟢 Cliente conectado: {request.sid}")
    socketio.emit('message', {'data': 'Bienvenido al servidor Real-Time'})

@socketio.on('disconnect')
def handle_disconnect():
    print(f"🔴 Cliente desconectado: {request.sid}")

@socketio.on('ping_server')
def handle_ping(data):
    print(f"Recibido ping: {data}")
    # Responder solo al que envió (emit) o a todos (broadcast=True)
    socketio.emit('pong_client', {'message': 'Pong desde Flask!'}, room=request.sid)