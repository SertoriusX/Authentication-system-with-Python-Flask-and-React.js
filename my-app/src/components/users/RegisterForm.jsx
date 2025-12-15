import React from 'react'

export default function RegisterForm({error,success,register,handleChange,onSumRegister}) {
  return (
    <div>RegisterForm
        <form onSubmit={onSumRegister}>
          <input type="text" name='username' value={register.username} onChange={handleChange} placeholder='username' />
          <input type="text" name='email' value={register.email} onChange={handleChange} placeholder='email' />
          <input type="password" name='password' value={register.password} onChange={handleChange} placeholder='password' />
          <input type="password" name='confirmPassword' value={register.confirmPassword} onChange={handleChange} placeholder='confirmPassword' />
          <button type='submit'>Register</button>
        </form>
      {error &&<p>{error}</p>}
            {success &&<p>{success}</p>}

    </div>
  )
}
