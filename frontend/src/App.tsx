import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import type { AuthUser } from './types'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'

function App() {
  const [user, setUser] = useState<AuthUser | null>(null)

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={setUser} />} />
      <Route
        path="/dashboard"
        element={
          user
            ? <DashboardPage user={user} onLogout={() => setUser(null)} />
            : <Navigate to="/login" />
        }
      />
      <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} />} />
    </Routes>
  )
}

export default App
