import React, { useState, useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api.js'
import Cookies from 'js-cookie'
import { AuthContext } from '../../context/AuthContext.jsx'
import '../../index.css'

export default function Login() {
    const navigate = useNavigate()
    const { setIsAuthenticated } = useContext(AuthContext)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [validation, setValidation] = useState([])
    const [loginFailed, setLoginFailed] = useState([])

    async function login(e) {
        e.preventDefault()

        await api.post('/api/login', {
            email: email,
            password: password
        })
            .then(response => {
                Cookies.set('token', response.data.data.token)
                Cookies.set('user', JSON.stringify(response.data.data.user))

                setIsAuthenticated(true)
                navigate('/admin/dashboard', { replace: true })
            })
            .catch(error => {
                setValidation(error.response.data)
                setLoginFailed(error.response.data)
            })
    }

    useEffect(() => {
        if(!validation && !loginFailed) return
        
        const timer = setTimeout(() => {
            setValidation('')
            setLoginFailed('')
        }, 3000)

        return () => clearTimeout(timer)
    })

    return (
        <div className='row justify-content-center mt-5' data-bs-theme='dark'>
            <div className='col-md-4'>
                <div className='card border-0 bs-dark-rgb rounded shadow-sm p-3'>
                    <div className='card-body'>
                        <label className='header'>
                            <h1>LOGIN</h1>
                        </label>
                        <hr />
                        <form onSubmit={login}>
                            <div className='form-group mb-3'>
                                <label className='mb-2 fw-bold'>Email address</label>
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className='form-control'
                                    placeholder='Input email' />
                            </div>
                            <div className='form-group mb-4'>
                                <label className='mb-1 fw-bold'>Password</label>
                                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='form-control'
                                    placeholder='admin123' />
                            </div>
                            <button type='submit' className='btn btn-primary w-100'>LOGIN</button>
                            {
                                loginFailed.message && (
                                    <div className='alert alert-danger mt-3'>
                                        {loginFailed.message}
                                    </div>
                                )
                            }
                            {
                                validation.errors && (
                                    <div className='alert alert-danger mt-2 pb-0'>
                                        {
                                            validation.errors.map((error, index) => (
                                                <p key={index}>{error.path} : {error.msg}</p>
                                            ))
                                        }
                                    </div>
                                )
                            }
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}