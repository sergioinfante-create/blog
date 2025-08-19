import { useState } from 'react'
export default function NoteForm({ onSubmit }){
  const [form, setForm] = useState({ title:'', content:'' })
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => { e.preventDefault(); onSubmit(form); setForm({title:'', content:''}) }
  return (<form onSubmit={submit}>
    <h3>Nueva nota</h3>
    <label>Título</label>
    <input name="title" value={form.title} onChange={handle} required />
    <label>Contenido</label>
    <textarea name="content" value={form.content} onChange={handle} rows={4} required />
    <button style={{marginTop:'.5rem'}}>Guardar</button>
  </form>)
}
