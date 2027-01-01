import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post('/token/', { username, password })
      localStorage.setItem('access', res.data.access)
      localStorage.setItem('refresh', res.data.refresh)
      navigate('/')
    } catch {
      setError('Usuario o contraseña incorrectos')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #0f3d2e 0%, #1a5c45 100%)',
    }}>
      <form onSubmit={handleSubmit} style={{
        background: '#fff',
        padding: 40,
        borderRadius: 16,
        width: 400,
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
      }}>
        <h1 style={{ marginBottom: 8, color: '#0f3d2e', fontSize: 28 }}>Admin Tower</h1>
        <p style={{ color: '#64748b', marginBottom: 24 }}>Panel Administrativo</p>

        {error && <p style={{ color: '#dc2626', marginBottom: 12, fontSize: 14 }}>{error}</p>}

        <input
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: '100%',
            padding: '14px 16px',
            marginBottom: 12,
            borderRadius: 10,
            border: '1px solid #e2e8f0',
            fontSize: 15,
          }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '14px 16px',
            marginBottom: 20,
            borderRadius: 10,
            border: '1px solid #e2e8f0',
            fontSize: 15,
          }}
        />
        <button type="submit" style={{
          width: '100%',
          padding: '14px',
          background: '#0f3d2e',
          color: '#fff',
          border: 'none',
          borderRadius: 10,
          fontSize: 16,
          fontWeight: 600,
        }}>
          Ingresar
        </button>
      </form>
    </div>
  )
}
