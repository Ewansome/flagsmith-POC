import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { AuthUser, Feature, FeaturesResponse } from '../types'
import '../App.css'

interface Props {
  user: AuthUser
  onLogout: () => void
}

export default function DashboardPage({ user, onLogout }: Props) {
  const [features, setFeatures] = useState<Record<string, Feature> | null>(null)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetch('/api/features', {
      headers: { Authorization: `Bearer ${user.token}` },
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch features')
        return res.json() as Promise<FeaturesResponse>
      })
      .then(data => setFeatures(data.features))
      .catch(err => setError(err.message))
  }, [user.token])

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Dashboard</h1>
      </div>
      <p>Logged in as <strong>{user.username}</strong></p>

      {error && <p style={{ color: '#f44336' }}>{error}</p>}

      {!features && !error && <p>Loading features...</p>}

      {features && (
        <>
          <h2>Feature Flags</h2>
          {Object.entries(features).map(([name, flag]) => (
            <div key={name} className={`card ${flag.enabled ? 'feature-enabled' : 'feature-disabled'}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>{name}</strong>
                <span className={`badge ${flag.enabled ? 'badge-enabled' : 'badge-disabled'}`}>
                  {flag.enabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              {flag.value !== null && (
                <p style={{ margin: '0.5rem 0 0', opacity: 0.7 }}>Value: {String(flag.value)}</p>
              )}
            </div>
          ))}
        </>
      )}

      <button onClick={handleLogout}>Log out</button>
    </>
  )
}
