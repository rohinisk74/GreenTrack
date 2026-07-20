import React, { createContext, useContext, useEffect, useState } from 'react'
import { signToken, decodeToken } from '../utils/fakeJwt'

const AuthContext = createContext(null)
const USERS_KEY = 'gt_users'
const TOKEN_KEY = 'gt_token'

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

// seed a demo admin + demo user on first load
function seed() {
  const users = getUsers()
  if (users.length === 0) {
    const seeded = [
      {
        id: 'u_admin',
        name: 'Admin User',
        email: 'admin@greentrack.io',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString(),
        avatar: '🛡️',
      },
      {
        id: 'u_demo',
        name: 'Asha Verma',
        email: 'demo@greentrack.io',
        password: 'demo1234',
        role: 'user',
        createdAt: new Date().toISOString(),
        avatar: '🌿',
      },
    ]
    saveUsers(seeded)
  }
}
seed()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
      const payload = decodeToken(token)
      if (payload) {
        const dbUser = getUsers().find((u) => u.id === payload.sub)
        if (dbUser) setUser(dbUser)
        else localStorage.removeItem(TOKEN_KEY)
      } else {
        localStorage.removeItem(TOKEN_KEY)
      }
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const users = getUsers()
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) throw new Error('Invalid email or password')
    const token = signToken({ sub: found.id, role: found.role })
    localStorage.setItem(TOKEN_KEY, token)
    setUser(found)
    return found
  }

  const register = async ({ name, email, password }) => {
    const users = getUsers()
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists')
    }
    const newUser = {
      id: 'u_' + Math.random().toString(36).slice(2, 10),
      name,
      email,
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
      avatar: ['🌱', '🌿', '🍃', '🌳', '♻️'][Math.floor(Math.random() * 5)],
    }
    users.push(newUser)
    saveUsers(users)
    const token = signToken({ sub: newUser.id, role: newUser.role })
    localStorage.setItem(TOKEN_KEY, token)
    setUser(newUser)
    return newUser
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY)
    setUser(null)
  }

  const updateProfile = (updates) => {
    const users = getUsers()
    const idx = users.findIndex((u) => u.id === user.id)
    if (idx > -1) {
      users[idx] = { ...users[idx], ...updates }
      saveUsers(users)
      setUser(users[idx])
    }
  }

  const allUsers = () => getUsers()

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, allUsers }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
