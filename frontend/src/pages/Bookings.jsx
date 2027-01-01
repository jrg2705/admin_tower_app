import { useEffect, useState } from 'react'
import api from '../api'

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const [amenities, setAmenities] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    Promise.all([
      api.get('/bookings/').catch(() => ({ data: [] })),
      api.get('/amenities/').catch(() => ({ data: [] })),
    ]).then(([b, a]) => {
      setBookings(b.data.results || b.data || [])
      setAmenities(a.data.results || a.data || [])
    }).finally(() => setLoading(false))
  }

  useEffect(load, [])

  if (loading) return <p>Cargando...</p>

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16, color: '#34d399' }}>Reservaciones</h1>

      <h3 style={{ marginBottom: 8 }}>Areas comunes</h3>
      {amenities.length === 0 && <p style={{ marginBottom: 16 }}>No hay areas comunes.</p>}
      <div style={{ display: 'grid', gap: 8, marginBottom: 24 }}>
        {amenities.map((a) => (
          <div key={a.id} style={{ background: '#1e293b', padding: 12, borderRadius: 10 }}>
            {a.name}
          </div>
        ))}
      </div>

      <h3 style={{ marginBottom: 8 }}>Reservas</h3>
      {bookings.length === 0 && <p>No hay reservas.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {bookings.map((b) => (
          <div key={b.id} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <strong>Reserva #{b.id}</strong>
            <p style={{ color: '#94a3b8', marginTop: 4 }}>
              {b.start_time || b.date || 'Sin fecha'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
