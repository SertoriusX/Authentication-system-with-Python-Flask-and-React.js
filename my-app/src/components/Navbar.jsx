import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext'
export default function Navbar() {
  const { token, logOut } = useContext(UserContext)
  const navigate = useNavigate()
  const logout = () => {
    logOut()
    navigate('/login')
  }
  return (
    <div>
      <ul>
        {token ? (<>
          <li><NavLink to='home'>Home</NavLink></li>
          <li><button onClick={logout}>Log out</button></li>
        </>) : (<>
          <li><NavLink to='register'>Register</NavLink></li>
          <li><NavLink to='login'>Login</NavLink></li></>)}


      </ul>
    </div>
  )
}
