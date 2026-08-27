// src/context/AuthContext.jsx
import { createContext, useContext, useState } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem('user') || 'null')
  )

  const login = async (username, password) => {
    const res = await axios.post('/api/auth/login/', { username, password })
    setUser(res.data)
    localStorage.setItem('user', JSON.stringify(res.data))
  }

  const logout = async () => {
    await axios.post('/api/auth/logout/')
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
