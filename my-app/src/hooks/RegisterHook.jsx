import { useState } from "react"
import axios from 'axios'

export const RegisterHook = (url) => {
    const [register, setRegister] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    })
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)
    const handleChange = (e) => {
        const { name, value } = e.target
        setRegister({ ...register, [name]: value })
        setError(null)
        setSuccess(null)
    }
    const onSumRegister = async (e) => {
        e.preventDefault()
        if(register.confirmPassword!==register.password){
            setError('Password donst mathch')
        }
    
        try {
             await axios.post(url, register)
            setRegister({
                username: '',
                email: '',
                password: '',
                confirmPassword: ''
            })
            setSuccess('Register succesfully')
        }
        catch (err) {
                console.error(err);
                setError('Something went wrong')
                
        }
    }
    return {error,success,register,handleChange,onSumRegister}
}