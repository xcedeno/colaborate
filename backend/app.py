# --- IMPORTANTE: Estas 2 líneas deben ir PRIMERO, antes de cualquier otro import ---
import eventlet
eventlet.monkey_patch()

from src import create_app, socketio

app = create_app()

if __name__ == '__main__':
    # Usamos socketio.run
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)