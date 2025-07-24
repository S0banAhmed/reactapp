// src/features/auth/authSlice.js
import { createSlice } from '@reduxjs/toolkit'

const tokenFromStorage = localStorage.getItem('token');
const idFromStorage = localStorage.getItem('id');
const nameFromStorage = localStorage.getItem('name');
const emailFromStorage = localStorage.getItem('email');
const is_verifiedFromStorage = localStorage.getItem('is_verified');
const locationFromStorage = localStorage.getItem('location');



const initialState = {
  token: tokenFromStorage || null,
  id: idFromStorage || null,
  name: nameFromStorage || null,
  email: emailFromStorage || null,
  location: locationFromStorage || null,
  is_verified: is_verifiedFromStorage || null,
  isAuthenticated: !!tokenFromStorage,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action) => {
      console.log("Payload")
      console.log(action.payload)
      state.token = action.payload.token
      state.id = action.payload.id
      state.name = action.payload.name
      state.email = action.payload.email
      state.is_verified = action.payload.is_verified
      state.isAuthenticated = true
      localStorage.setItem('token', action.payload.token)
      localStorage.setItem('id', action.payload.id)
      localStorage.setItem('name', action.payload.name)
      localStorage.setItem('email', action.payload.email)
      localStorage.setItem('is_verified', action.payload.is_verified)
    },
    logout: (state) => {
      state.token = null
      state.id = null
      state.name = null
      state.email = null
      state.is_verified = null
      state.isAuthenticated = false
      localStorage.removeItem('token')
      localStorage.removeItem('id')
      localStorage.removeItem('name')
      localStorage.removeItem('email')
      localStorage.removeItem('is_verified')
    },
  },
})

export const { setToken, logout } = authSlice.actions
export default authSlice.reducer
