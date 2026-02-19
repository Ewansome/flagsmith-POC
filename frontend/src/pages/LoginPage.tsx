import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { AuthUser } from '../types'
import '../App.css'

interface Props {
  onLogin: (user: AuthUser) => void
}

export default function LoginPage({ onLogin }: Props) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const res = await fetch('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })

    if (!res.ok) {
      const body = await res.json().catch(() => null)
      setError(body?.detail ?? 'Login failed')
      return
    }

    const data = await res.json()
    onLogin({ username, token: data.access_token })
    navigate('/dashboard')
  }

  return (
    <>
      <h1>Flagsmith PoC</h1>
      <p>Log in with your credentials:</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Log in</button>
      </form>
      {error && <p style={{ color: '#f44336' }}>{error}</p>}
    </>
  )
}
