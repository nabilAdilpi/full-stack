import AppRoutes from './routes/index.jsx'
import { Link } from 'react-router-dom'
import homeIcon from './assets/home.svg'

export default function App() {
  return (
    <div>
      <nav className='navbar navbar-expand-lg bg-dark' data-bs-theme='dark'>
        <div className='container'>
          <label className='judul'>
            <img src="/polman.png" />
            <h1 style={{ color: 'gray' }}>SITTA&ensp;</h1>
            <h1>POLMAN</h1>
          </label>
          <div className='collapse navbar-collapse' id='navbarSupportedContent'>
            <ul className='navbar-nav ms-auto mb-2 mb-lg-0'>
              <li className='nav-item'>
                <Link to='/' className='navbar-brand fw-bold'>HOME</Link>
                <button
                  className='navbar-toggler'
                  type='button'
                  data-bs-toggle='collapse'
                  data-bs-target='#navbarSupportedContent'
                  aria-controls='navbarSupportedContent'
                  aria-expanded='false'
                  aria-label='Toggle navigation'
                >
                  <img src={homeIcon} alt="" width={50} />
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className='container mt-5'>
        <AppRoutes />
      </div>
    </div>
  )
}