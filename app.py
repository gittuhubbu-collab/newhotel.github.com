from flask_dance.contrib.google import make_google_blueprint, google
    # Google OAuth setup (replace with your credentials)
    app.config['GOOGLE_OAUTH_CLIENT_ID'] = 'YOUR_GOOGLE_CLIENT_ID'
    app.config['GOOGLE_OAUTH_CLIENT_SECRET'] = 'YOUR_GOOGLE_CLIENT_SECRET'
    google_bp = make_google_blueprint(
        client_id=app.config['GOOGLE_OAUTH_CLIENT_ID'],
        client_secret=app.config['GOOGLE_OAUTH_CLIENT_SECRET'],
        scope=["profile", "email"],
        redirect_url="/api/login/google/authorized"
    )
    app.register_blueprint(google_bp, url_prefix="/api/login/google")

    @app.route('/api/login/google/authorized')
    def google_login_authorized():
        if not google.authorized:
            return jsonify({'error': 'Google login failed'}), 401
        resp = google.get("/oauth2/v2/userinfo")
        if not resp.ok:
            return jsonify({'error': 'Failed to fetch user info'}), 401
        info = resp.json()
        email = info.get('email')
        if not email:
            return jsonify({'error': 'No email from Google'}), 400
        user = User.query.filter_by(email=email).first()
        if not user:
            user = User(email=email, is_admin=False)
            user.set_password(os.urandom(16).hex())  # random password
            db.session.add(user)
            db.session.commit()
        login_user(user)
        # Optionally redirect to frontend with session
        return jsonify({'ok': True, 'user': user.to_dict()})
from flask_cors import CORS
import random
import string
from flask import session
def generate_otp(length=6):
    return ''.join(random.choices(string.digits, k=length))

otp_store = {}  # In-memory OTP store: {contact: otp}. Replace with persistent store in production.
    # Send OTP endpoint (email or phone)
    @app.route('/api/send_otp', methods=['POST'])
    def send_otp():
        data = request.json or {}
        contact = data.get('contact')
        if not contact:
            return jsonify({'error': 'Missing contact'}), 400
        otp = generate_otp()
        otp_store[contact] = otp
        # TODO: Integrate with real SMS/email provider
        print(f"[DEBUG] OTP for {contact}: {otp}")
        return jsonify({'ok': True, 'message': 'OTP sent'})

    # Register endpoint (after OTP verified)
    @app.route('/api/register', methods=['POST'])
    def api_register():
        data = request.json or {}
        contact = data.get('contact')
        otp = data.get('otp')
        username = data.get('username')
        password = data.get('password')
        if not (contact and otp and username and password):
            return jsonify({'error': 'Missing fields'}), 400
        if otp_store.get(contact) != otp:
            return jsonify({'error': 'Invalid OTP'}), 400
        if User.query.filter((User.email == contact) | (User.email == username)).first():
            return jsonify({'error': 'User already exists'}), 409
        user = User(email=contact, is_admin=False)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()
        del otp_store[contact]
        login_user(user)
        return jsonify({'ok': True, 'user': user.to_dict()})

    # Login with password (email/phone + password)
    @app.route('/api/login', methods=['POST'])
    def api_login_v2():
        data = request.json or {}
        contact = data.get('contact')
        password = data.get('password')
        if not (contact and password):
            return jsonify({'error': 'Missing credentials'}), 400
        user = User.query.filter_by(email=contact).first()
        if user and user.check_password(password):
            login_user(user)
            return jsonify({'ok': True, 'user': user.to_dict()})
        return jsonify({'error': 'Invalid credentials'}), 401
from flask import Flask, request, jsonify, send_from_directory
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from werkzeug.utils import secure_filename
import os
from models import db, User, MenuItem, Payment
from datetime import datetime

UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

def create_app():
    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///hotel.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    app.config['SECRET_KEY'] = 'dev-secret'
    app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

    db.init_app(app)

    # Enable CORS for all routes (for development)
    CORS(app)

    login_manager = LoginManager()
    login_manager.init_app(app)

    @login_manager.user_loader
    def load_user(user_id):
        return User.query.get(int(user_id))

    # Auth
    @app.route('/api/login', methods=['POST'])
    def api_login():
        data = request.json or {}
        email = data.get('email')
        password = data.get('password')
        if not email or not password:
            return jsonify({'error':'missing credentials'}), 400
        user = User.query.filter_by(email=email).first()
        if user and user.check_password(password):
            login_user(user)
            return jsonify({'ok':True,'admin':user.is_admin})
        return jsonify({'error':'invalid credentials'}), 401

    @app.route('/api/logout', methods=['POST'])
    @login_required
    def api_logout():
        logout_user()
        return jsonify({'ok':True})

    # Menu endpoints
    @app.route('/api/menu', methods=['GET','POST'])
    def menu_list_create():
        if request.method == 'GET':
            items = MenuItem.query.all()
            return jsonify([i.to_dict() for i in items])
        data = request.json or {}
        item = MenuItem(name=data.get('name',''), price=float(data.get('price',0)), cost=float(data.get('cost',0)), image=data.get('image',''))
        db.session.add(item)
        db.session.commit()
        return jsonify(item.to_dict()), 201

    @app.route('/api/menu/<int:item_id>', methods=['GET','PUT','DELETE'])
    def menu_item(item_id):
        item = MenuItem.query.get_or_404(item_id)
        if request.method == 'GET':
            return jsonify(item.to_dict())
        if request.method == 'PUT':
            data = request.json or {}
            item.name = data.get('name', item.name)
            item.price = float(data.get('price', item.price))
            item.cost = float(data.get('cost', item.cost))
            item.image = data.get('image', item.image)
            db.session.commit()
            return jsonify(item.to_dict())
        db.session.delete(item)
        db.session.commit()
        return jsonify({'ok':True})

    # Payments
    @app.route('/api/payments', methods=['GET','POST'])
    def payments():
        if request.method == 'GET':
            q = Payment.query.order_by(Payment.created_at.desc()).all()
            return jsonify([p.to_dict() for p in q])
        data = request.json or {}
        p = Payment(method=data.get('method','unknown'), amount=float(data.get('amount',0)), items=data.get('items',''))
        db.session.add(p)
        db.session.commit()
        return jsonify(p.to_dict()), 201

    # Profit stats: return total revenue, cost, profit per day (simple aggregation)
    @app.route('/api/stats/profit', methods=['GET'])
    def profit_stats():
        # Simple aggregation by date
        rows = db.session.query(Payment).all()
        data = {}
        for p in rows:
            key = p.created_at.strftime('%Y-%m-%d')
            if key not in data:
                data[key] = {'revenue':0.0,'cost':0.0}
            data[key]['revenue'] += p.amount
            # naive cost estimation: lookup menu items by name in items string and sum costs
            for name in (p.items or '').split(','):
                name = name.strip()
                if not name: continue
                mi = MenuItem.query.filter(MenuItem.name.ilike(f"%{name}%")).first()
                if mi:
                    data[key]['cost'] += mi.cost
        # convert to list sorted
        out = []
        for k in sorted(data.keys()):
            rev = data[k]['revenue']
            cost = data[k]['cost']
            out.append({'date':k,'revenue':rev,'cost':cost,'profit':rev-cost})
        return jsonify(out)

    # Image upload endpoint
    @app.route('/api/upload_image', methods=['POST'])
    def upload_image():
        if 'image' not in request.files:
            return jsonify({'error':'no file'}), 400
        f = request.files['image']
        filename = secure_filename(f.filename)
        path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        f.save(path)
        return jsonify({'url':f'/uploads/{filename}'})

    # serve uploads
    @app.route('/uploads/<path:filename>')
    def serve_uploads(filename):
        return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True)
