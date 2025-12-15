import React from 'react'
import LoginForm from '../components/users/LoginForm.jsx'
import { LoginHook } from '../hooks/LoginHook.jsx'
import { BaseUrl } from '../api/BaseUrl.jsx'

export default function Login() {
  const {error,success,login,handleChangeLogin,onSumLogin}=LoginHook(`${BaseUrl}/login`)
  return (
    <div>Login

        <LoginForm  error={error} success={success} login={login} handleChangeLogin={handleChangeLogin} onSumLogin={onSumLogin} />
    </div>
  )
}
