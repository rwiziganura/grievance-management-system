import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

// Mock users
const MOCK_USERS = [
  { email: 'user@gmail.com', password: 'user123', role: 'user', name: 'John User' },
  { email: 'admin@gmail.com', password: 'admin123', role: 'admin', name: 'Admin User' }
]

interface User {
  email: string
  name: string
  role: 'user' | 'admin'
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => boolean
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check localStorage on mount
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = (email: string, password: string): boolean => {
    const foundUser = MOCK_USERS.find(
      u => u.email === email && u.password === password
    )
    
    if (foundUser) {
      const userToSave = {
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role as 'user' | 'admin'
      }
      setUser(userToSave)
      localStorage.setItem('user', JSON.stringify(userToSave))
      localStorage.setItem('role', foundUser.role)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('role')
  }

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
