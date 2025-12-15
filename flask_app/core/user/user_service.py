from .model import User,user_dict
from core import db,bcrypt
from flask import jsonify
from flask_jwt_extended import create_access_token,get_jwt_identity

class UserRegisterService:
    @staticmethod
    def create_new_account(data):
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')
        if not username or not email or not password:
            return jsonify({'msg': 'Missing fields'}), 400
        if User.query.filter_by(username=username).first():
            return jsonify({'msg': 'Username already exists'}), 400
        if User.query.filter_by(email=email).first():
            return jsonify({'msg': 'Email already exists'}), 400
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
        new_user = User(
            username=username,
            email=email,
            password=hashed_password
        )
        db.session.add(new_user)
        db.session.commit()
        return jsonify({
            "msg": "User created successfully",
            "user": user_dict(new_user)
        }), 201


class UserLoginService:

    @staticmethod
    def login_account(data):
        username=data.get('username')
        password=data.get('password')
        user=User.query.filter_by(username=username).first()
        if not user or not bcrypt.check_password_hash(user.password, password):
            return jsonify({'msg':'Your username or password is incorrect'})
        access_token=create_access_token(identity=user.id)
        return jsonify({'user':user_dict(user),'access_token':access_token})
    
    @staticmethod
    def user_info():
        current_user=get_jwt_identity()
        user=User.query.get(current_user)
        return jsonify(user_dict(user))