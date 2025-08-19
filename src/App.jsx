import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Notes from './pages/Notes'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from './store/authSlice'

export default function App(){
  const { user } = useSelector(s => s.auth)
  const dispatch = useDispatch()
  return (
    <div className="container">
      <nav className="nav">
        <div><Link to="/notes"><strong>Notas SPA</strong></Link></div>
        <div style={{display:'flex', gap:'.5rem'}}>
          {user ? (<>
            <span className="badge">{user.username}</span>
            <Link to="/profile">Perfil</Link>
            <button onClick={()=>dispatch(logout())}>Cerrar sesión</button>
          </>) : (<>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/register">Registro</Link>
          </>)}
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Navigate to="/notes" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/notes" element={<Notes />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<div className="card">Página no encontrada</div>} />
      </Routes>
    </div>
  )
}
