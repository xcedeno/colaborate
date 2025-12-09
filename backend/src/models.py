
from src.extensions import db
from datetime import datetime

class Board(db.Model):
    __tablename__ = 'boards'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relación: Un tablero tiene muchas listas
    # cascade="all, delete-orphan": Si borro el tablero, se borran sus listas
    lists = db.relationship('List', backref='board', lazy=True, cascade="all, delete-orphan", order_by='List.position')

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            # Incluiremos las listas anidadas para facilitar el frontend
            'lists': [l.to_dict() for l in self.lists]
        }

class List(db.Model):
    __tablename__ = 'lists'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    position = db.Column(db.Integer, default=0) # Para ordenar columnas (0, 1, 2...)
    board_id = db.Column(db.Integer, db.ForeignKey('boards.id'), nullable=False)
    
    # Relación: Una lista tiene muchas tarjetas
    cards = db.relationship('Card', backref='list', lazy=True, cascade="all, delete-orphan", order_by='Card.position')

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'position': self.position,
            'cards': [c.to_dict() for c in self.cards]
        }

class Card(db.Model):
    __tablename__ = 'cards'
    
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text, nullable=False)
    position = db.Column(db.Integer, default=0) # Para ordenar tarjetas verticalmente
    list_id = db.Column(db.Integer, db.ForeignKey('lists.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'content': self.content,
            'position': self.position,
            'list_id': self.list_id
        }