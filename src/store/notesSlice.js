import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/api'

export const fetchNotes = createAsyncThunk('notes/fetch', async (_, { rejectWithValue })=>{
  try { const { data } = await api.get('/notes'); return data }
  catch(e){ return rejectWithValue('No se pudieron cargar las notas') }
})
export const addNote = createAsyncThunk('notes/add', async (payload, { rejectWithValue })=>{
  try { const { data } = await api.post('/notes', payload); return data }
  catch(e){ return rejectWithValue('No se pudo crear la nota') }
})
export const updateNote = createAsyncThunk('notes/update', async ({id, data:payload}, { rejectWithValue })=>{
  try { const { data } = await api.put(`/notes/${id}`, payload); return data }
  catch(e){ return rejectWithValue('No se pudo actualizar la nota') }
})
export const deleteNote = createAsyncThunk('notes/delete', async (id, { rejectWithValue })=>{
  try { await api.delete(`/notes/${id}`); return id }
  catch(e){ return rejectWithValue('No se pudo eliminar la nota') }
})

const slice = createSlice({
  name:'notes',
  initialState:{ items:[], loading:false, error:null },
  reducers:{},
  extraReducers:b=>{
    b.addCase(fetchNotes.pending, s=>{s.loading=true;s.error=null})
     .addCase(fetchNotes.fulfilled, (s,{payload})=>{ s.loading=false; s.items=payload })
     .addCase(fetchNotes.rejected, (s,{payload})=>{ s.loading=false; s.error=payload })
     .addCase(addNote.fulfilled, (s,{payload})=>{ s.items.unshift(payload) })
     .addCase(updateNote.fulfilled, (s,{payload})=>{ const i=s.items.findIndex(n=>n._id===payload._id); if(i>-1) s.items[i]=payload })
     .addCase(deleteNote.fulfilled, (s,{payload:id})=>{ s.items=s.items.filter(n=>n._id!==id) })
  }
})
export default slice.reducer
