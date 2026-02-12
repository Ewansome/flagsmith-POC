import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { LoginResponse } from '../types'
import '../App.css'

const USERS = [
  { id: 'beta_user', label: 'Beta User' },
  { id: 'normal_user', label: 'Normal User' },
]

interface Props {
  onLogin: (user: LoginResponse) => void
}

export default function LoginPage({ onLogin }: Props) {
  const [selectedUser, setSelectedUser] = useState(USERS[0].id)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: selectedUser }),
    })

    if (!res.ok) {
      setError('Login failed')
      return
    }

    const data: LoginResponse = await res.json()
    onLogin(data)
    navigate('/dashboard')
  }

  return (
    <>
      <h1>Flagsmith PoC</h1>
      <p>Select a user to log in:</p>
      <form onSubmit={handleSubmit}>
        <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)}>
          {USERS.map(u => (
            <option key={u.id} value={u.id}>{u.label}</option>
          ))}
        </select>
        <button type="submit">Log in</button>
      </form>
      {error && <p style={{ color: '#f44336' }}>{error}</p>}
    </>
  )
}
