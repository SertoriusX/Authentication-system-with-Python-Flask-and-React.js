import React, { useState } from 'react'
import { UserContext } from './UserContext'

export default function UserContextProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('access_token'))

  const saveToken = (newToken) => {
    localStorage.setItem('access_token', newToken)
    setToken(newToken)
  }

  const logOut = () => {
    localStorage.removeItem('access_token')
    setToken(null)
  }

  return (
    <UserContext.Provider value={{ token, saveToken, logOut }}>
      {children}
    </UserContext.Provider>
  )
}
