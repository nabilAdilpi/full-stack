import { Link } from 'react-router-dom'
import '../../index.css'

export default function Home() {
    return (
        <div className='p-4 mb-4 bg-light rounded-3 shadow-sm margin-top'>
            <div className='container-fluid py-5'>
                <h1 className='display-5 fw-bold'>WELCOME TO SITTA POLMAN</h1>
                <p className='col-md-12 fs-4'>Silahkan masuk website menggunakan akun anda atau daftar akun terlebih dahulu</p>
                <hr />
                <Link to='/register' className='btn btn-primary btn-lg me-3'>REGISTER</Link>
                <Link to='/login' className='btn btn-secondary btn-lg'>LOGIN</Link>
            </div>
        </div>
    )
}