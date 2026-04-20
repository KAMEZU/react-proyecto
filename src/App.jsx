// =======================================================
// CAPA DE PRESENTACIÓN  -  App (Router principal)
// -------------------------------------------------------
// Gestiona las rutas protegidas de la aplicación.
// - /login           → Capa de Presentación (Login.jsx)
// - /dashboard       → Ruta protegida → Dashboard.jsx
// - /                → Redirige a /dashboard
// =======================================================

import { Routes, Route, Navigate } from 'react-router-dom'
import Login     from './pages/Login'
import Dashboard from './pages/Dashboard'
import { estaAutenticado } from './services/authService'
import './App.css'

// ── Ruta Protegida ───────────────────────────────────────
// Si no hay sesión activa, redirige al login.
function RutaProtegida({ children }) {
  return estaAutenticado() ? children : <Navigate to="/login" replace />
}

// ── App principal ────────────────────────────────────────
export default function App() {
  return (
    <Routes>
      {/* Ruta pública */}
      <Route path="/login" element={<Login />} />

      {/* Ruta protegida — inventario DecoraDesign */}
      <Route
        path="/dashboard"
        element={
          <RutaProtegida>
            <Dashboard />
          </RutaProtegida>
        }
      />

      {/* Redirige la raíz al dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Cualquier ruta desconocida va al dashboard */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
