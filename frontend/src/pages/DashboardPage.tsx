import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { AuthUser, Feature, FeaturesResponse } from '../types'
import '../App.scss'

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
      <div className="flex-between">
        <h1>Dashboard</h1>
      </div>
      <p>Logged in as <strong>{user.username}</strong></p>

      {error && <p className="error-text">{error}</p>}

      {!features && !error && <p>Loading features...</p>}

      {features && (
        <>
          <h2>Feature Flags</h2>
          {Object.entries(features).map(([name, flag]) => (
            <div key={name} className={`card ${flag.enabled ? 'feature-enabled' : 'feature-disabled'}`}>
              <div className="flex-between">
                <strong>{name}</strong>
                <span className={`badge ${flag.enabled ? 'badge-enabled' : 'badge-disabled'}`}>
                  {flag.enabled ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              {flag.value !== null && (
                <p className="feature-value">Value: {String(flag.value)}</p>
              )}
            </div>
          ))}
        </>
      )}

      <button onClick={handleLogout}>Log out</button>
    </>
  )
}
