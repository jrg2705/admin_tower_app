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
    color: isActive ? '#fff' : dark ? '#e2e8f0' : '#334155',
  })

  const sidebarBg = dark ? '#1e293b' : '#ffffff'
  const border = dark ? '#334155' : '#e2e8f0'
  const textMuted = dark ? '#94a3b8' : '#64748b'
  const btnBg = dark ? '#1e293b' : '#ffffff'
  const btnText = dark ? '#e2e8f0' : '#334155'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: dark ? '#0f172a' : '#f4f6f9' }}>
      <aside style={{
        width: 260,
        background: sidebarBg,
        padding: 20,
        borderRight: `1px solid ${border}`,
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ color: dark ? '#34d399' : '#0f3d2e', fontSize: 22, fontWeight: 700 }}>Admin Tower</h2>
          <p style={{ color: textMuted, fontSize: 13 }}>Panel Administrativo</p>
        </div>

        <nav style={{ flex: 1 }}>
          <NavLink to="/" end style={link}>Dashboard</NavLink>
          <NavLink to="/estates" style={link}>Propiedades</NavLink>
          <NavLink to="/users" style={link}>Usuarios</NavLink>
          <NavLink to="/documents" style={link}>Documentos</NavLink>
          <NavLink to="/reports" style={link}>Reportes</NavLink>
          <NavLink to="/maintenance" style={link}>Mantenimiento</NavLink>
          <NavLink to="/finance" style={link}>Finanzas</NavLink>
          <NavLink to="/bookings" style={link}>Reservaciones</NavLink>
        </nav>

        <button onClick={toggleTheme} style={{ marginBottom: 8, padding: '10px', border: `1px solid ${border}`, borderRadius: 8, background: btnBg, color: btnText }}>
          {dark ? 'Modo claro' : 'Modo oscuro'}
        </button>
        <button onClick={logout} style={{ padding: '10px', border: `1px solid ${border}`, borderRadius: 8, background: btnBg, color: btnText }}>
          Cerrar sesión
        </button>
      </aside>

      <main style={{ flex: 1, padding: 32 }}>
        <Outlet />
      </main>
    </div>
  )
}
