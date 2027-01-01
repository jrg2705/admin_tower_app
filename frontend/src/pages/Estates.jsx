import { useEffect, useState } from 'react'
import api from '../api'

export default function Estates() {
  const [estates, setEstates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/estates/')
      .then((res) => setEstates(res.data.results || res.data))
      .catch(() => setEstates([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando...</p>

  return (
    <div>
      <h1 style={{ marginBottom: 16, color: '#1b6b3a' }}>Propiedades</h1>
      {estates.length === 0 && <p>No hay propiedades registradas.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {estates.map((e) => (
          <div key={e.id} style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <strong>{e.name}</strong>
            <p style={{ color: '#666', marginTop: 4 }}>{e.address}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
