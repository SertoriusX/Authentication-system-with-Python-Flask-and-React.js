from core import db
from uuid import uuid4 

def get_uuid():
    return uuid4().hex

class User(db.Model):
    __tablename__ = 'user'

    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    username = db.Column(db.String(32), nullable=False, unique=True)
    email = db.Column(db.String(120), nullable=False, unique=True)
    password = db.Column(db.String(128), nullable=False)

    def __init__(self, username, email, password):
        self.username = username
        self.email = email
        self.password = password
def user_dict(user):
    return {
        "id":user.id,
        "username":user.username,
        "email":user.email
    }
        
