import { useEffect, useState } from 'react'
import api from '../api'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ username: '', email: '', first_name: '', last_name: '', role: 'RESIDENT', password: '' })
  const [saving, setSaving] = useState(false)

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
    try {
      await api.post('/users/', { ...form, must_change_password: true })
      setForm({ username: '', email: '', first_name: '', last_name: '', role: 'RESIDENT', password: '' })
      load()
    } catch {
      alert('Error al crear usuario')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p>Cargando...</p>

  return (
    <div>
      <h1 className="page-title">Usuarios</h1>

      <form onSubmit={create} className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>Nuevo usuario</h3>
        <input name="username" placeholder="Usuario" value={form.username} onChange={onChange} required style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #ddd' }} />
        <input name="email" placeholder="Email" value={form.email} onChange={onChange} style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #ddd' }} />
        <input name="first_name" placeholder="Nombre" value={form.first_name} onChange={onChange} style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #ddd' }} />
        <input name="last_name" placeholder="Apellido" value={form.last_name} onChange={onChange} style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #ddd' }} />
        <input name="password" placeholder="Contraseña temporal" value={form.password} onChange={onChange} required style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #ddd' }} />
        <select name="role" value={form.role} onChange={onChange} style={{ width: '100%', padding: 10, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }}>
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
          <div key={u.id} className="card">
            <strong>{u.username}</strong>
            <p style={{ color: '#666', marginTop: 4 }}>{u.role} · {u.email}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
