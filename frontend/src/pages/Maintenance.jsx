import { useEffect, useState } from 'react'
import api from '../api'

export default function Maintenance() {
  const [works, setWorks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/maintenance-works/')
      .then((res) => setWorks(res.data.results || res.data))
      .catch(() => setWorks([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando...</p>

  return (
    <div>
      <h1 style={{ marginBottom: 16, color: '#1b6b3a' }}>Mantenimiento</h1>
      {works.length === 0 && <p>No hay trabajos de mantenimiento.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {works.map((w) => (
          <div key={w.id} style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <strong>{w.title}</strong>
            <p style={{ color: '#666', marginTop: 4 }}>{w.status} · {w.contractor || 'Sin contratista'}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
