import { useContext, useState } from "react"
import { UserContext } from "../context/UserContext"
import {  useNavigate } from 'react-router-dom'

import axios from 'axios'
export const LoginHook = (url) => {
    const {saveToken}=useContext(UserContext)
    const navigate=useNavigate()
    const [login, setLogin] = useState({
        username: '',
        password: '',
    })
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)
    const handleChangeLogin = (e) => {
        const { name, value } = e.target
        setLogin({ ...login, [name]: value })
        setError(null)
        setSuccess(null)
    }
    const onSumLogin = async (e) => {
        e.preventDefault()

    
        try {
          const res= await axios.post(url, login)
            setLogin({
                username: '',
                password: '',
            })
            setSuccess('Login succesfully')
            saveToken(res.data.access_token)
            console.log('Access Token:', res.data.access_token);

            navigate('/home')
            
        }
        catch (err) {
                console.error(err);
                setError('Something went wrong')
                
        }
    }
    return {error,success,login,handleChangeLogin,onSumLogin}
}