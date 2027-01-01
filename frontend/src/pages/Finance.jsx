import { useEffect, useState } from 'react'
import api from '../api'

export default function Finance() {
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/invoices/')
      .then((res) => setInvoices(res.data.results || res.data))
      .catch(() => setInvoices([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>Cargando...</p>

  return (
    <div>
      <h1 className="page-title">Finanzas</h1>
      {invoices.length === 0 && <p>No hay facturas.</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {invoices.map((inv) => (
          <div key={inv.id} className="card">
            <strong>Factura #{inv.id}</strong>
            <p style={{ marginTop: 4 }}>Monto: {inv.amount}</p>
            <p style={{ color: '#666' }}>{inv.status} · Vence: {inv.due_date}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
