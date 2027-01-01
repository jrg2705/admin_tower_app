import { useState, useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

export default function Layout() {
  const navigate = useNavigate()
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('theme') === 'dark'
    setDark(saved)
    document.documentElement.classList.toggle('dark', saved)
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  const logout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-5 flex flex-col shadow-sm">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-emerald-800 dark:text-emerald-400">Admin Tower</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Panel Administrativo</p>
        </div>

        <nav className="flex-1 space-y-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg font-medium transition ${
                isActive
                  ? 'bg-emerald-800 text-white dark:bg-emerald-600'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/estates"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg font-medium transition ${
                isActive
                  ? 'bg-emerald-800 text-white dark:bg-emerald-600'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`
            }
          >
            Propiedades
          </NavLink>
          <NavLink
            to="/documents"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg font-medium transition ${
                isActive
                  ? 'bg-emerald-800 text-white dark:bg-emerald-600'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`
            }
          >
            Documentos
          </NavLink>
          <NavLink
            to="/maintenance"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg font-medium transition ${
                isActive
                  ? 'bg-emerald-800 text-white dark:bg-emerald-600'
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`
            }
          >
            Mantenimiento
          </NavLink>
        </nav>

        <button
          onClick={toggleTheme}
          className="mb-3 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          {dark ? '☀️ Modo claro' : '🌙 Modo oscuro'}
        </button>

        <button
          onClick={logout}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          Cerrar sesión
        </button>
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  )
}
