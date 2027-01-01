import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Estates from './pages/Estates'
import Documents from './pages/Documents'
import Maintenance from './pages/Maintenance'
import Users from './pages/Users'
import Finance from './pages/Finance'

function PrivateRoute({ children }) {
  const token = localStorage.getItem('access')
  return token ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="estates" element={<Estates />} />
        <Route path="documents" element={<Documents />} />
        <Route path="maintenance" element={<Maintenance />} />
        <Route path="users" element={<Users />} />
        <Route path="finance" element={<Finance />} />
      </Route>
    </Routes>
  )
}
