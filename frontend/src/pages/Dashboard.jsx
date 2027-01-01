export default function Dashboard() {
  const stats = [
    { label: 'Propiedades', value: '—' },
    { label: 'Reportes abiertos', value: '—' },
    { label: 'Documentos', value: '—' },
    { label: 'Trabajos activos', value: '—' },
  ]

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p style={{ color: '#64748b', marginBottom: 24 }}>Resumen general del sistema</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {stats.map((s) => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#0f3d2e' }}>{s.value}</div>
            <div style={{ color: '#64748b', marginTop: 4, fontSize: 14 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 8 }}>Bienvenido</h3>
        <p style={{ color: '#475569' }}>
          Desde aquí puedes gestionar propiedades, documentos, mantenimientos y más.
        </p>
      </div>
    </div>
  )
}
