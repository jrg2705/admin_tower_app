import { useEffect, useState } from 'react'
import api from '../api'

export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    username: '', email: '', first_name: '', last_name: '', role: 'RESIDENT', password: '',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const empty = { username: '', email: '', first_name: '', last_name: '', role: 'RESIDENT', password: '' }

  const load = () => {
    api.get('/users/')
      .then((res) => setUsers(res.data.results || res.data))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const startEdit = (u) => {
    setEditing(u.id)
    setForm({
      username: u.username || '',
      email: u.email || '',
      first_name: u.first_name || '',
      last_name: u.last_name || '',
      role: u.role || 'RESIDENT',
      password: '',
    })
  }

  const cancelEdit = () => {
    setEditing(null)
    setForm(empty)
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const payload = { ...form }
      if (!payload.password) delete payload.password
      if (editing) {
        await api.patch(`/users/${editing}/`, payload)
      } else {
        await api.post('/users/', { ...payload, must_change_password: true })
      }
      cancelEdit()
      load()
    } catch (err) {
      const detail = err.response?.data
      const msg = detail?.detail || detail?.username?.[0] || JSON.stringify(detail) || 'Error desconocido'
      setError(msg)
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    if (!confirm('Eliminar este usuario?')) return
    try {
      await api.delete(`/users/${id}/`)
      load()
    } catch {
      alert('Error al eliminar')
    }
  }

  const changeRole = async (id, role) => {
    try {
      await api.patch(`/users/${id}/`, { role })
      load()
    } catch {
      alert('Error al cambiar rol')
    }
  }

  if (loading) return <p>Cargando...</p>

  const inputStyle = {
    width: '100%', maxWidth: 480, padding: 10, marginBottom: 8,
    borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#fff',
  }

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16, color: '#34d399' }}>Usuarios</h1>

      <form onSubmit={save} style={{ background: '#1e293b', padding: 20, borderRadius: 12, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>{editing ? 'Editar usuario' : 'Nuevo usuario'}</h3>
        {error && <p style={{ color: '#fca5a5', marginBottom: 12 }}>{error}</p>}
        <input name="username" placeholder="Usuario" value={form.username} onChange={onChange} required style={inputStyle} />
        <input name="email" placeholder="Email" value={form.email} onChange={onChange} style={inputStyle} />
        <input name="first_name" placeholder="Nombre" value={form.first_name} onChange={onChange} style={inputStyle} />
        <input name="last_name" placeholder="Apellido" value={form.last_name} onChange={onChange} style={inputStyle} />
        <input name="password" placeholder={editing ? 'Nueva contraseña (dejar vacío para no cambiar)' : 'Contraseña temporal'} value={form.password} onChange={onChange} style={inputStyle} />
        <select name="role" value={form.role} onChange={onChange} style={inputStyle}>
          <option value="RESIDENT">Residente</option>
          <option value="OWNER">Propietario</option>
          <option value="TENANT">Inquilino</option>
          <option value="SUPERVISOR">Supervisor</option>
          <option value="ADMIN">Administrador</option>
        </select>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" disabled={saving} style={{ padding: '10px 16px', background: '#0f3d2e', color: '#fff', border: 'none', borderRadius: 8 }}>
            {saving ? 'Guardando...' : editing ? 'Actualizar' : 'Crear usuario'}
          </button>
          {editing && (
            <button type="button" onClick={cancelEdit} style={{ padding: '10px 16px', background: '#334155', color: '#fff', border: 'none', borderRadius: 8 }}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div style={{ display: 'grid', gap: 12 }}>
        {users.map((u) => (
          <div key={u.id} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <strong>{u.username}</strong>
                <p style={{ color: '#94a3b8', marginTop: 4 }}>
                  {u.first_name} {u.last_name} · {u.email}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => startEdit(u)} style={{ padding: '6px 10px', fontSize: 13, border: '1px solid #475569', borderRadius: 6, background: 'transparent', color: '#e2e8f0' }}>
                  Editar
                </button>
                <button onClick={() => remove(u.id)} style={{ padding: '6px 10px', fontSize: 13, border: '1px solid #7f1d1d', borderRadius: 6, background: 'transparent', color: '#fca5a5' }}>
                  Eliminar
                </button>
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <select
                value={u.role}
                onChange={(e) => changeRole(u.id, e.target.value)}
                style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #334155', background: '#0f172a', color: '#fff', fontSize: 13 }}
              >
                <option value="RESIDENT">Residente</option>
                <option value="OWNER">Propietario</option>
                <option value="TENANT">Inquilino</option>
                <option value="SUPERVISOR">Supervisor</option>
                <option value="ADMIN">Administrador</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
