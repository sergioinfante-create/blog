import { useSelector } from 'react-redux'
export default function Profile(){
  const { user } = useSelector(s => s.auth)
  return (<div className="card">
    <h2>Perfil</h2>
    <p><strong>Usuario:</strong> {user?.username}</p>
    <p>Esta sección puede incluir edición de datos del usuario.</p>
  </div>)
}
