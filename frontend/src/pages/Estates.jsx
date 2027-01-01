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
    } catch (err) {
      alert('Error al crear propiedad')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p>Cargando...</p>

  return (
    <div>
      <h1 className="page-title">Propiedades</h1>

      <form onSubmit={create} className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>Nueva propiedad</h3>
        <input
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #ddd' }}
        />
        <input
          placeholder="Dirección"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          style={{ width: '100%', padding: 10, marginBottom: 12, borderRadius: 8, border: '1px solid #ddd' }}
        />
        <button type="submit" disabled={saving} style={{ padding: '10px 16px', background: '#0f3d2e', color: '#fff', border: 'none', borderRadius: 8 }}>
          {saving ? 'Guardando...' : 'Crear propiedad'}
        </button>
      </form>

      {estates.length === 0 && <p>No hay propiedades registradas.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {estates.map((e) => (
          <div key={e.id} className="card">
            <strong>{e.name}</strong>
            <p style={{ color: '#666', marginTop: 4 }}>{e.address}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
