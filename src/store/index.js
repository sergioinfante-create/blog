import { configureStore } from '@reduxjs/toolkit'
import auth from './authSlice'
import notes from './notesSlice'
export default configureStore({ reducer: { auth, notes } })
