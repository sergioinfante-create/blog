import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser } from '../store/authSlice'
import { Link, Navigate } from 'react-router-dom'

export default function Register(){
  const [form, setForm] = useState({ username:'', password:'' })
  const dispatch = useDispatch()
  const { token, loading, error } = useSelector(s => s.auth)
  const onSubmit = e => { e.preventDefault(); dispatch(registerUser(form)) }
  if(token) return <Navigate to="/notes" replace />
  return (<div className="card" style={{maxWidth:420, margin:'2rem auto'}}>
    <h2>Registro</h2>
    <form onSubmit={onSubmit}>
      <label>Usuario</label>
      <input value={form.username} onChange={e=>setForm({...form, username:e.target.value})} required/>
      <label>Contraseña</label>
      <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
      <button disabled={loading} style={{marginTop:'1rem'}}>{loading?'Creando...':'Crear cuenta'}</button>
      {error && <p style={{color:'crimson'}}>{error}</p>}
    </form>
    <p style={{marginTop:'1rem'}}>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
  </div>)
}
