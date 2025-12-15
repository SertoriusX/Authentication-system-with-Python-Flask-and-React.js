import React from 'react'
import RegisterForm from '../components/users/RegisterForm.jsx'
import { RegisterHook } from '../hooks/RegisterHook.jsx'
import { BaseUrl } from '../api/BaseUrl.jsx'

export default function Register() {
    const {error,success,register,handleChange,onSumRegister}=RegisterHook(`${BaseUrl}/register`)
  return (
    <div>Register

        <RegisterForm error={error} success={success} register={register} handleChange={handleChange} onSumRegister={onSumRegister} />
    </div>
  )
}
