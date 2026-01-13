from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from flask_login import UserMixin
from datetime import datetime

db = SQLAlchemy()

class User(db.Model, UserMixin):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(200), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    is_admin = db.Column(db.Boolean, default=False)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {'id':self.id,'email':self.email,'is_admin':self.is_admin}

class MenuItem(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    price = db.Column(db.Float, default=0.0)
    cost = db.Column(db.Float, default=0.0)
    image = db.Column(db.String(400), default='')

    def to_dict(self):
        return {'id':self.id,'name':self.name,'price':self.price,'cost':self.cost,'image':self.image}

class Payment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    method = db.Column(db.String(100), default='unknown')
    amount = db.Column(db.Float, default=0.0)
    items = db.Column(db.String(800), default='')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {'id':self.id,'method':self.method,'amount':self.amount,'items':self.items,'created_at':self.created_at.isoformat()}
