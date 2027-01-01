import { useEffect, useState } from 'react'
import api from '../api'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ username: '', email: '', first_name: '', last_name: '', role: 'RESIDENT', password: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = () => {
    api.get('/users/')
      .then((res) => setUsers(res.data.results || res.data))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const create = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      await api.post('/users/', { ...form, must_change_password: true })
      setForm({ username: '', email: '', first_name: '', last_name: '', role: 'RESIDENT', password: '' })
      load()
    } catch (err) {
      const detail = err.response?.data
      const msg = detail?.detail || detail?.username?.[0] || detail?.password?.[0] || JSON.stringify(detail) || 'Error desconocido'
      setError(msg)
      console.error('Error creando usuario:', detail)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p>Cargando...</p>

  const inputStyle = {
    width: '100%',
    maxWidth: 480,
    padding: 10,
    marginBottom: 8,
    borderRadius: 8,
    border: '1px solid #334155',
    background: '#0f172a',
    color: '#fff',
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16, color: '#34d399' }}>Usuarios</h1>

      <form onSubmit={create} style={{ background: '#1e293b', padding: 20, borderRadius: 12, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>Nuevo usuario</h3>
        {error && <p style={{ color: '#fca5a5', marginBottom: 12 }}>{error}</p>}
        <input name="username" placeholder="Usuario" value={form.username} onChange={onChange} required style={inputStyle} />
        <input name="email" placeholder="Email" value={form.email} onChange={onChange} style={inputStyle} />
        <input name="first_name" placeholder="Nombre" value={form.first_name} onChange={onChange} style={inputStyle} />
        <input name="last_name" placeholder="Apellido" value={form.last_name} onChange={onChange} style={inputStyle} />
        <input name="password" placeholder="Contraseña temporal" value={form.password} onChange={onChange} required style={inputStyle} />
        <select name="role" value={form.role} onChange={onChange} style={inputStyle}>
          <option value="RESIDENT">Residente</option>
          <option value="OWNER">Propietario</option>
          <option value="TENANT">Inquilino</option>
          <option value="SUPERVISOR">Supervisor</option>
          <option value="ADMIN">Administrador</option>
        </select>
        <button type="submit" disabled={saving} style={{ padding: '10px 16px', background: '#0f3d2e', color: '#fff', border: 'none', borderRadius: 8 }}>
          {saving ? 'Creando...' : 'Crear usuario'}
        </button>
      </form>

      <div style={{ display: 'grid', gap: 12 }}>
        {users.map((u) => (
          <div key={u.id} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <strong>{u.username}</strong>
            <p style={{ color: '#94a3b8', marginTop: 4 }}>{u.role} · {u.email}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
