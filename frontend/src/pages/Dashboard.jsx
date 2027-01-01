export default function Dashboard() {
  const stats = [
    { label: 'Propiedades', value: '—' },
    { label: 'Reportes abiertos', value: '—' },
    { label: 'Documentos', value: '—' },
    { label: 'Trabajos activos', value: '—' },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-emerald-900 dark:text-emerald-400 mb-2">Dashboard</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Resumen general del sistema</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700 text-center"
          >
            <div className="text-3xl font-bold text-emerald-800 dark:text-emerald-400">{s.value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-2">Bienvenido</h3>
        <p className="text-gray-600 dark:text-gray-300">
          Desde aquí puedes gestionar propiedades, documentos, mantenimientos y más.
        </p>
      </div>
    </div>
  )
}
