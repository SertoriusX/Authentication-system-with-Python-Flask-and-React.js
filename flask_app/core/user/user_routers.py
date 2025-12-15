from flask import request
from .user_service import UserRegisterService,UserLoginService
from core import app
from flask_jwt_extended import jwt_required


@app.route('/register',methods=['POST'])
def register():
    data=request.get_json()
    service=UserRegisterService()
    register=service.create_new_account(data)   
    return register

@app.route('/login',methods=['POST'])
def login():
    data=request.get_json()
    service=UserLoginService()
    login=service.login_account(data)
    return login

@app.route('/profile',methods=['GET'])
@jwt_required()
def profile_info():
    service=UserLoginService()
    profile=service.user_info()
    return profile
