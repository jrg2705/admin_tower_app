import { useEffect, useState } from 'react'
import api from '../api'

export default function Maintenance() {
  const [works, setWorks] = useState([])
  const [estates, setEstates] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    title: '', description: '', estate: '', contractor: '',
    start_date: '', end_date: '', status: 'SCHEDULED',
  })
  const [saving, setSaving] = useState(false)

  const empty = { title: '', description: '', estate: '', contractor: '', start_date: '', end_date: '', status: 'SCHEDULED' }

  const load = () => {
    api.get('/maintenance-works/')
      .then((res) => setWorks(res.data.results || res.data))
      .catch(() => setWorks([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    api.get('/estates/').then((res) => setEstates(res.data.results || res.data)).catch(() => {})
  }, [])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const startEdit = (w) => {
    setEditing(w.id)
    setForm({
      title: w.title || '',
      description: w.description || '',
      estate: w.estate || '',
      contractor: w.contractor || '',
      start_date: w.start_date || '',
      end_date: w.end_date || '',
      status: w.status || 'SCHEDULED',
    })
  }

  const cancelEdit = () => {
    setEditing(null)
    setForm(empty)
  }

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) {
        await api.patch(`/maintenance-works/${editing}/`, form)
      } else {
        await api.post('/maintenance-works/', form)
      }
      cancelEdit()
      load()
    } catch {
      alert('Error al guardar')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (id) => {
    if (!confirm('Eliminar este trabajo?')) return
    try {
      await api.delete(`/maintenance-works/${id}/`)
      load()
    } catch {
      alert('Error al eliminar')
    }
  }

  const changeStatus = async (id, status) => {
    try {
      await api.patch(`/maintenance-works/${id}/`, { status })
      load()
    } catch {
      alert('Error al cambiar estado')
    }
  }

  if (loading) return <p>Cargando...</p>

  const inputStyle = {
    width: '100%', maxWidth: 480, padding: 10, marginBottom: 8,
    borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#fff',
  }

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16, color: '#34d399' }}>Mantenimiento</h1>

      <form onSubmit={save} style={{ background: '#1e293b', padding: 20, borderRadius: 12, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>{editing ? 'Editar trabajo' : 'Nuevo trabajo'}</h3>
        <input name="title" placeholder="Título" value={form.title} onChange={onChange} required style={inputStyle} />
        <textarea name="description" placeholder="Descripción" value={form.description} onChange={onChange} style={{ ...inputStyle, height: 70 }} />
        <select name="estate" value={form.estate} onChange={onChange} required style={inputStyle}>
          <option value="">Selecciona propiedad</option>
          {estates.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
        <input name="contractor" placeholder="Contratista" value={form.contractor} onChange={onChange} style={inputStyle} />
        <div style={{ display: 'flex', gap: 8, maxWidth: 480 }}>
          <input type="date" name="start_date" value={form.start_date} onChange={onChange} style={{ ...inputStyle, flex: 1 }} />
          <input type="date" name="end_date" value={form.end_date} onChange={onChange} style={{ ...inputStyle, flex: 1 }} />
        </div>
        <select name="status" value={form.status} onChange={onChange} style={inputStyle}>
          <option value="SCHEDULED">Programado</option>
          <option value="IN_PROGRESS">En proceso</option>
          <option value="COMPLETED">Completado</option>
          <option value="CANCELLED">Cancelado</option>
        </select>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" disabled={saving} style={{ padding: '10px 16px', background: '#0f3d2e', color: '#fff', border: 'none', borderRadius: 8 }}>
            {saving ? 'Guardando...' : editing ? 'Actualizar' : 'Crear trabajo'}
          </button>
          {editing && (
            <button type="button" onClick={cancelEdit} style={{ padding: '10px 16px', background: '#334155', color: '#fff', border: 'none', borderRadius: 8 }}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {works.length === 0 && <p>No hay trabajos de mantenimiento.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {works.map((w) => (
          <div key={w.id} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <strong>{w.title}</strong>
                <p style={{ color: '#94a3b8', marginTop: 4 }}>
                  {w.contractor || 'Sin contratista'}
                </p>
                {(w.start_date || w.end_date) && (
                  <p style={{ color: '#64748b', fontSize: 13, marginTop: 2 }}>
                    {w.start_date || '-'} → {w.end_date || '-'}
                  </p>
                )}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => startEdit(w)} style={{ padding: '6px 10px', fontSize: 13, border: '1px solid #475569', borderRadius: 6, background: 'transparent', color: '#e2e8f0' }}>
                  Editar
                </button>
                <button onClick={() => remove(w.id)} style={{ padding: '6px 10px', fontSize: 13, border: '1px solid #7f1d1d', borderRadius: 6, background: 'transparent', color: '#fca5a5' }}>
                  Eliminar
                </button>
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <select
                value={w.status}
                onChange={(e) => changeStatus(w.id, e.target.value)}
                style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #334155', background: '#0f172a', color: '#fff', fontSize: 13 }}
              >
                <option value="SCHEDULED">Programado</option>
                <option value="IN_PROGRESS">En proceso</option>
                <option value="COMPLETED">Completado</option>
                <option value="CANCELLED">Cancelado</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
