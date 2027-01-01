import { NavLink, Outlet, useNavigate } from 'react-router-dom'

export default function Layout() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  const linkStyle = ({ isActive }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '12px 16px',
    borderRadius: 10,
    marginBottom: 4,
    fontWeight: 500,
    fontSize: 15,
    background: isActive ? '#0f3d2e' : 'transparent',
    color: isActive ? '#fff' : '#334155',
    transition: 'all 0.15s',
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: 260,
        background: '#ffffff',
        padding: '24px 16px',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{ marginBottom: 32, paddingLeft: 8 }}>
          <h2 style={{ color: '#0f3d2e', fontSize: 22, fontWeight: 700 }}>Admin Tower</h2>
          <p style={{ color: '#64748b', fontSize: 13, marginTop: 2 }}>Panel Administrativo</p>
        </div>

        <nav style={{ flex: 1 }}>
          <NavLink to="/" end style={linkStyle}>Dashboard</NavLink>
          <NavLink to="/estates" style={linkStyle}>Propiedades</NavLink>
          <NavLink to="/documents" style={linkStyle}>Documentos</NavLink>
          <NavLink to="/maintenance" style={linkStyle}>Mantenimiento</NavLink>
        </nav>

        <button
          onClick={logout}
          style={{
            padding: '12px',
            border: '1px solid #e2e8f0',
            borderRadius: 10,
            background: '#fff',
            color: '#475569',
            fontWeight: 500,
          }}
        >
          Cerrar sesión
        </button>
      </aside>

      <main style={{ flex: 1, padding: '32px 40px', background: '#f4f6f9' }}>
        <Outlet />
      </main>
    </div>
  )
}
