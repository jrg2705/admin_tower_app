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

  const link = ({ isActive }) => ({
    display: 'block',
    padding: '12px 16px',
    borderRadius: 10,
    marginBottom: 4,
    fontWeight: 500,
    background: isActive ? '#0f3d2e' : 'transparent',
    color: isActive ? '#fff' : '#334155',
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 260, background: '#fff', padding: 20, borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ color: '#0f3d2e', fontSize: 22, fontWeight: 700 }}>Admin Tower</h2>
          <p style={{ color: '#64748b', fontSize: 13 }}>Panel Administrativo</p>
        </div>

        <nav style={{ flex: 1 }}>
          <NavLink to="/" end style={link}>Dashboard</NavLink>
          <NavLink to="/estates" style={link}>Propiedades</NavLink>
          <NavLink to="/users" style={link}>Usuarios</NavLink>
          <NavLink to="/documents" style={link}>Documentos</NavLink>
          <NavLink to="/maintenance" style={link}>Mantenimiento</NavLink>
          <NavLink to="/finance" style={link}>Finanzas</NavLink>
        </nav>

        <button onClick={toggleTheme} style={{ marginBottom: 8, padding: '10px', border: '1px solid #e2e8f0', borderRadius: 8, background: '#fff' }}>
          {dark ? 'Modo claro' : 'Modo oscuro'}
        </button>
        <button onClick={logout} style={{ padding: '10px', border: '1px solid #e2e8f0', borderRadius: 8, background: '#fff' }}>
          Cerrar sesión
        </button>
      </aside>

      <main style={{ flex: 1, padding: 32 }}>
        <Outlet />
      </main>
    </div>
  )
}
