import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNotes, addNote, updateNote, deleteNote } from '../store/notesSlice'
import NoteForm from '../components/NoteForm'

export default function Notes(){
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector(s => s.notes)
  const [query, setQuery] = useState('')

  useEffect(()=>{ dispatch(fetchNotes()) }, [dispatch])
  const filtered = items.filter(n => n.title.toLowerCase().includes(query.toLowerCase()) || n.content.toLowerCase().includes(query.toLowerCase()))

  return (<div>
    <div className="card">
      <h2>Tus notas</h2>
      <input placeholder="Buscar..." value={query} onChange={e=>setQuery(e.target.value)} />
    </div>
    <div className="row">
      <div className="col">
        <div className="card"><NoteForm onSubmit={(data)=>dispatch(addNote(data))} /></div>
      </div>
      <div className="col">
        <div className="card">
          {loading && <p>Cargando...</p>}
          {error && <p style={{color:'crimson'}}>{error}</p>}
          {filtered.length===0 ? <p>No hay notas.</p> : (
            <ul className="list">
              {filtered.map(n => (
                <li key={n._id}>
                  <strong>{n.title}</strong><br/>
                  <small>{new Date(n.updatedAt || n.createdAt || Date.now()).toLocaleString()}</small>
                  <p>{n.content}</p>
                  <div className="row">
                    <button onClick={()=>dispatch(updateNote({id:n._id, data:{...n, title:n.title+' (edit)'}}))}>Editar rápido</button>
                    <button onClick={()=>dispatch(deleteNote(n._id))}>Eliminar</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  </div>)
}
