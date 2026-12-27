import React, { useState } from "react"
import { useNavigate } from 'react-router-dom'
import api from '../../services/api.js'
import '../../index.css'

export default function Register() {
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [validation, setValidation] = useState([])

    async function register(e) {
        e.preventDefault()

        await api.post('/api/register', {
            name: name,
            email: email,
            password: password
        })
            .then(() => {
                navigate('/login')
            })
            .catch(error => {
                setValidation(error.response.data)
            })
    }

    return (
        <div className='row justify-content-center mt-5' data-bs-theme='dark'>
            <div className='col-md-4'>
                <div className='card border-0 bs-dark-rgb rounded shadow-sm p-2'>
                    <div className='card-body'>
                        <label className='header'>
                            <h1>REGISTER</h1>
                        </label>
                        <hr />
                        <form onSubmit={register}>
                            <div className="row">
                                <div className="col-md-12 mb-2">
                                    <div className='form-group mb-3'>
                                        <label className='mb-1 fw-bold'>Name</label>
                                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className='form-control'
                                            placeholder='Input name' />
                                    </div>
                                </div>
                            </div>
                            <div className="row mb-3">
                                <div className="col-md-6 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1 fw-bold">Email Address</label>
                                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control"
                                            placeholder="Input email" />
                                    </div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <div className="form-group">
                                        <label className="mb-1 fw-bold">Password</label>
                                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-control"
                                            placeholder="admin123" />
                                    </div>
                                </div>
                            </div>
                            <button type='submit' className='btn btn-primary w-100'>REGISTER</button>
                            {
                                validation.errors && (
                                    <div className="alert alert-danger mt-2 pb-0">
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