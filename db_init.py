from app import create_app
from models import db, User, MenuItem

app = create_app()

def init_db():
    with app.app_context():
        db.create_all()
        # create default admin if not exists
        if not User.query.filter_by(email='admin@example.com').first():
            u = User(email='admin@example.com', is_admin=True)
            u.set_password('adminpass')
            db.session.add(u)
        # create sample menu items
        if not MenuItem.query.first():
            mi = [
                MenuItem(name='Hotel Classic', price=499.0, cost=200.0),
                MenuItem(name='Deluxe Room', price=899.0, cost=350.0),
                MenuItem(name='Breakfast', price=99.0, cost=30.0),
            ]
            db.session.add_all(mi)
        db.session.commit()

if __name__ == '__main__':
    init_db()
    print('Initialized DB and created default admin (admin@example.com / adminpass)')
