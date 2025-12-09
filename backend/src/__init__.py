from flask import Flask
from src.extensions import db, migrate, socketio
import os

def create_app():
    app = Flask(__name__)
    
    # Configuración
    app.config['SECRET_KEY'] = 'secret!'
    app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL')
    
    # Inicializar
    db.init_app(app)
    migrate.init_app(app, db)

    from src.models import Board, List, Card
    
   # Inicializar SocketIO con Redis Y FORZANDO CORS AQUÍ TAMBIÉN
    redis_url = os.environ.get('REDIS_URL')
    # cors_allowed_origins="*" es la clave para evitar el error 401
    socketio.init_app(app, message_queue=redis_url, cors_allowed_origins="*")

    # Rutas HTTP normales
    @app.route('/')
    def index():
        return "Collaborate API Running with WebSockets!"

    # Importar eventos de socket (Lo haremos en un momento)
    from src.sockets import main

    return app