import { NavLink, Outlet, useNavigate } from 'react-router-dom'

export default function Layout() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    navigate('/login')
  }

  const linkStyle = ({ isActive }) => ({
    display: 'block',
    padding: '10px 16px',
    borderRadius: 8,
    marginBottom: 4,
    background: isActive ? '#1b6b3a' : 'transparent',
    color: isActive ? '#fff' : '#333',
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{ width: 240, background: '#fff', padding: 16, borderRight: '1px solid #eee' }}>
        <h3 style={{ color: '#1b6b3a', marginBottom: 20 }}>Admin Tower</h3>
        <nav>
          <NavLink to="/" end style={linkStyle}>Dashboard</NavLink>
          <NavLink to="/estates" style={linkStyle}>Propiedades</NavLink>
          <NavLink to="/documents" style={linkStyle}>Documentos</NavLink>
          <NavLink to="/maintenance" style={linkStyle}>Mantenimiento</NavLink>
        </nav>
        <button onClick={logout} style={{ marginTop: 24, width: '100%', padding: 10, border: '1px solid #ddd', borderRadius: 8, background: '#fff' }}>
          Cerrar sesión
        </button>
      </aside>
      <main style={{ flex: 1, padding: 24 }}>
        <Outlet />
      </main>
    </div>
  )
}
