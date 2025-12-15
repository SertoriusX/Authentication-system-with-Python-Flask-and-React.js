import React from 'react'

export default function LoginForm({error,success,login,handleChangeLogin,onSumLogin}) {
  return (
    <div>LoginForm


       <form onSubmit={onSumLogin}>
          <input type="text" name='username' value={login.username} onChange={handleChangeLogin} placeholder='username' />
          <input type="password" name='password' value={login.password} onChange={handleChangeLogin} placeholder='password' />
          <button type='submit'>Login</button>
        </form>
      {error &&<p>{error}</p>}
            {success &&<p>{success}</p>}
    </div>
  )
}
