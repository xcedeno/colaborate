from flask import Blueprint, jsonify
from src.extensions import db
from src.models import Board, List, Card

bp = Blueprint('boards', __name__, url_prefix='/api/boards')

@bp.route('/<int:board_id>', methods=['GET'])
def get_board(board_id):
    # Gracias a las relaciones de SQLAlchemy, esto traerá todo anidado
    board = db.session.get(Board, board_id)
    if not board:
        return jsonify({'error': 'Board not found'}), 404
    return jsonify(board.to_dict()), 200

# --- HELPER PARA CREAR DATOS DE PRUEBA RÁPIDO ---
@bp.route('/init', methods=['POST'])
def init_data():
    # Limpiar todo (Opcional, cuidado en prod)
    db.drop_all()
    db.create_all()

    # 1. Crear Tablero
    board = Board(title="Proyecto Collaborate v1.0")
    db.session.add(board)
    db.session.commit()

    # 2. Crear Listas (Columnas)
    l1 = List(title="Por Hacer 📝", position=0, board_id=board.id)
    l2 = List(title="En Progreso 🔨", position=1, board_id=board.id)
    l3 = List(title="Hecho ✅", position=2, board_id=board.id)
    db.session.add_all([l1, l2, l3])
    db.session.commit()

    # 3. Crear Tarjetas
    c1 = Card(content="Configurar Docker", position=0, list_id=l1.id)
    c2 = Card(content="Diseñar Base de Datos", position=1, list_id=l1.id)
    c3 = Card(content="Instalar React", position=0, list_id=l2.id)
    db.session.add_all([c1, c2, c3])
    db.session.commit()

    return jsonify({'message': 'Datos de prueba creados!', 'board_id': board.id})