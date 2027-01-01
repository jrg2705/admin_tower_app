import { useEffect, useState } from 'react'
import api from '../api'

export default function Estates() {
  const [estates, setEstates] = useState([])
  const [loading, setLoading] = useState(true)
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [saving, setSaving] = useState(false)

  const load = () => {
    api.get('/estates/')
      .then((res) => setEstates(res.data.results || res.data))
      .catch(() => setEstates([]))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const create = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.post('/estates/', { name, address })
      setName('')
      setAddress('')
      load()
    } catch {
      alert('Error al crear propiedad')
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
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16, color: '#34d399' }}>Propiedades</h1>

      <form onSubmit={create} style={{ background: '#1e293b', padding: 20, borderRadius: 12, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>Nueva propiedad</h3>
        <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} required style={inputStyle} />
        <input placeholder="Dirección" value={address} onChange={(e) => setAddress(e.target.value)} required style={inputStyle} />
        <button type="submit" disabled={saving} style={{ padding: '10px 16px', background: '#0f3d2e', color: '#fff', border: 'none', borderRadius: 8 }}>
          {saving ? 'Guardando...' : 'Crear propiedad'}
        </button>
      </form>

      {estates.length === 0 && <p>No hay propiedades registradas.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {estates.map((e) => (
          <div key={e.id} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <strong>{e.name}</strong>
            <p style={{ color: '#94a3b8', marginTop: 4 }}>{e.address}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
