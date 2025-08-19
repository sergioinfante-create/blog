import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../services/api'

export const loginUser = createAsyncThunk('auth/login', async (creds, { rejectWithValue })=>{
  try { const { data } = await api.post('/auth/login', creds); return data }
  catch (e){ return rejectWithValue(e.response?.data?.error || 'Error al iniciar sesión') }
})

export const registerUser = createAsyncThunk('auth/register', async (payload, { rejectWithValue })=>{
  try { await api.post('/auth/register', payload); const { data } = await api.post('/auth/login', payload); return data }
  catch (e){ return rejectWithValue(e.response?.data?.error || 'Error al registrarse') }
})

const initial = {
  token: localStorage.getItem('token') || null,
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  loading: false, error: null
}

const slice = createSlice({
  name:'auth', initialState: initial,
  reducers:{ logout(state){ state.token=null; state.user=null; localStorage.removeItem('token'); localStorage.removeItem('user') } },
  extraReducers: b=>{
    b.addCase(loginUser.pending, s=>{s.loading=true;s.error=null})
     .addCase(loginUser.fulfilled, (s,{payload})=>{ s.loading=false; s.token=payload.token; s.user=payload.user||{username:'usuario'}; localStorage.setItem('token', s.token); localStorage.setItem('user', JSON.stringify(s.user)) })
     .addCase(loginUser.rejected, (s,{payload})=>{ s.loading=false; s.error=payload })
     .addCase(registerUser.pending, s=>{s.loading=true;s.error=null})
     .addCase(registerUser.fulfilled, (s,{payload})=>{ s.loading=false; s.token=payload.token; s.user=payload.user||{username:'usuario'}; localStorage.setItem('token', s.token); localStorage.setItem('user', JSON.stringify(s.user)) })
     .addCase(registerUser.rejected, (s,{payload})=>{ s.loading=false; s.error=payload })
  }
})
export const { logout } = slice.actions
export default slice.reducer
