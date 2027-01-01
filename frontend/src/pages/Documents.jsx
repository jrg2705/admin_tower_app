import { useEffect, useState } from 'react'
import api from '../api'

export default function Documents() {
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [file, setFile] = useState(null)
  const [estateId, setEstateId] = useState('')
  const [estates, setEstates] = useState([])
  const [saving, setSaving] = useState(false)

  const load = () => {
    api.get('/documents/')
      .then((res) => setDocs(res.data.results || res.data))
      .catch(() => setDocs([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    api.get('/estates/').then((res) => setEstates(res.data.results || res.data)).catch(() => {})
  }, [])

  const upload = async (e) => {
    e.preventDefault()
    if (!file || !estateId) return alert('Selecciona archivo y propiedad')
    setSaving(true)
    const form = new FormData()
    form.append('title', title)
    form.append('file', file)
    form.append('estate', estateId)
    try {
      await api.post('/documents/', form, { headers: { 'Content-Type': 'multipart/form-data' } })
      setTitle('')
      setFile(null)
      setEstateId('')
      load()
    } catch {
      alert('Error al subir')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p>Cargando...</p>

  return (
    <div style={{ maxWidth: 640 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, marginBottom: 16, color: '#34d399' }}>Documentos</h1>

      <form onSubmit={upload} style={{ background: '#1e293b', padding: 20, borderRadius: 12, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 12 }}>Subir documento</h3>
        <input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
        />
        <select
          value={estateId}
          onChange={(e) => setEstateId(e.target.value)}
          required
          style={{ width: '100%', padding: 10, marginBottom: 8, borderRadius: 8, border: '1px solid #334155', background: '#0f172a', color: '#fff' }}
        >
          <option value="">Selecciona propiedad</option>
          {estates.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          required
          style={{ width: '100%', marginBottom: 12, color: '#fff' }}
        />
        <button type="submit" disabled={saving} style={{ padding: '10px 16px', background: '#0f3d2e', color: '#fff', border: 'none', borderRadius: 8 }}>
          {saving ? 'Subiendo...' : 'Subir documento'}
        </button>
      </form>

      {docs.length === 0 && <p>No hay documentos.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {docs.map((d) => (
          <div key={d.id} style={{ background: '#1e293b', padding: 16, borderRadius: 12 }}>
            <strong>{d.title}</strong>
            {d.file && (
              <div style={{ marginTop: 8 }}>
                <a href={d.file} target="_blank" rel="noreferrer" style={{ color: '#34d399' }}>Descargar</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
