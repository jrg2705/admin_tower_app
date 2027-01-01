import { useEffect, useState } from 'react'
import api from '../api'

export default function Reports() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    api.get('/maintenance-requests/')
      .then((res) => setReports(res.data.results || res.data))
      .catch(() => setReports([]))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const changeStatus = async (id, status) => {
    try {
      await api.patch(`/maintenance-requests/${id}/`, { status })
      load()
    } catch {
      alert('Error al cambiar estado')
    }
  }

  if (loading) return <p>Cargando...</p>

  return (
    <div style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16, color: '#34d399' }}>Reportes de residentes</h1>
      {reports.length === 0 && <p>No hay reportes.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {reports.map((r) => (
          <div key={r.id} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <strong>{r.title}</strong>
            <p style={{ color: '#94a3b8', marginTop: 4 }}>{r.description}</p>
            <p style={{ color: '#64748b', fontSize: 13, marginTop: 4 }}>
              {r.apartment} · {r.requester}
            </p>
            <div style={{ marginTop: 10 }}>
              <select
                value={r.status}
                onChange={(e) => changeStatus(r.id, e.target.value)}
                style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid #334155', background: '#0f172a', color: '#fff', fontSize: 13 }}
              >
                <option value="PENDING">Pendiente</option>
                <option value="IN_PROGRESS">En proceso</option>
                <option value="RESOLVED">Resuelto</option>
                <option value="CLOSED">Cerrado</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
