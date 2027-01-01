import { useEffect, useState } from 'react'
import api from '../api'

export default function Documents() {
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/documents/')
      .then((res) => setDocs(res.data.results || res.data))
      .catch(() => setDocs([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando...</p>

  return (
    <div>
      <h1 style={{ marginBottom: 16, color: '#1b6b3a' }}>Documentos</h1>
      {docs.length === 0 && <p>No hay documentos.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {docs.map((d) => (
          <div key={d.id} style={{ background: '#fff', padding: 16, borderRadius: 12 }}>
            <strong>{d.title}</strong>
            {d.file && (
              <div style={{ marginTop: 8 }}>
                <a href={d.file} target="_blank" rel="noreferrer">Descargar</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
