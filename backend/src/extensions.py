from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_socketio import SocketIO

db = SQLAlchemy()
migrate = Migrate()
# cors_allowed_origins="*" permite conexiones desde cualquier lado (dev)
socketio = SocketIO(cors_allowed_origins="*")