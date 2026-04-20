// =======================================================
// CAPA DE PRESENTACIÓN  -  Login + Registro
// -------------------------------------------------------
// Dos modos dentro de la misma página, alternables con
// tabs. Toda la lógica de validación la resuelve el
// authService (Capa de Negocio).
// No tiene reglas de negocio ni accede a MySQL.
// =======================================================

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import {
  iniciarSesion,
  registrarUsuario,
  guardarSesion,
} from '../services/authService'

export default function Login() {
  const [modo,       setModo]      = useState('login')   // 'login' | 'registro'
  const [correo,     setCorreo]    = useState('')
  const [usuario,    setUsuario]   = useState('')
  const [contrasena, setContrasena] = useState('')
  const [cargando,   setCargando]  = useState(false)
  const navegacion = useNavigate()

  const esRegistro = modo === 'registro'

  function cambiarModo(nuevo) {
    setModo(nuevo)
    setCorreo('')
    setUsuario('')
    setContrasena('')
  }

  // ── Lógica de Login ──────────────────────────────────
  async function manejarLogin() {
    const autenticado = await iniciarSesion(usuario, contrasena)
    guardarSesion(autenticado)
    await Swal.fire({
      icon: 'success',
      title: `Bienvenido, ${autenticado.nombre}`,
      timer: 1500,
      showConfirmButton: false,
    })
    navegacion('/dashboard')
  }

  // ── Lógica de Registro ───────────────────────────────
  async function manejarRegistro() {
    const creado = await registrarUsuario({ correo, usuario, contrasena })
    await Swal.fire({
      icon: 'success',
      title: 'Cuenta creada',
      text: `Usuario "${creado.usuario}" registrado. Ya puedes iniciar sesion.`,
    })
    cambiarModo('login')
    setUsuario(creado.usuario)
  }

  // ── Submit ───────────────────────────────────────────
  async function onSubmit(e) {
    e.preventDefault()
    setCargando(true)
    try {
      if (esRegistro) await manejarRegistro()
      else            await manejarLogin()
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: esRegistro ? 'No se pudo crear la cuenta' : 'Error al ingresar',
        text: error.message,
      })
    } finally {
      setCargando(false)
    }
  }

  // ── Render ───────────────────────────────────────────
  return (
    <div className="login-contenedor">
      <form className="login-formulario" onSubmit={onSubmit}>

        {/* Logo DecoraDesign */}
        <div className="login-logo">
          <div className="logo-icon" style={{ width: 48, height: 48, margin: '0 auto 0.75rem' }}>
            <svg viewBox="0 0 24 24">
              <path d="M2 20h20v2H2zM4 10h2v9H4zm7 0h2v9h-2zm7 0h2v9h-2zM2 7l10-5 10 5z"/>
            </svg>
          </div>
          <div className="logo-text" style={{ alignItems: 'center' }}>
            <span className="logo-name" style={{ color: 'var(--dark)' }}>DecoraDesign</span>
            <span className="logo-sub">Diseño Exclusivo</span>
          </div>
          <p className="login-subtitulo" style={{ marginTop: '0.5rem' }}>
            {esRegistro ? 'Crea una cuenta de acceso' : 'Inicia sesion para continuar'}
          </p>
        </div>

        {/* Tabs Login / Registro */}
        <div className="login-tabs">
          <button
            type="button"
            className={`login-tab ${!esRegistro ? 'activo' : ''}`}
            onClick={() => cambiarModo('login')}
            disabled={cargando}
          >
            Ingresar
          </button>
          <button
            type="button"
            className={`login-tab ${esRegistro ? 'activo' : ''}`}
            onClick={() => cambiarModo('registro')}
            disabled={cargando}
          >
            Registrarse
          </button>
        </div>

        {/* Campo Correo — solo en modo registro */}
        {esRegistro && (
          <div className="login-campo">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              type="email"
              placeholder="tu@correo.cl"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              disabled={cargando}
              autoComplete="email"
            />
          </div>
        )}

        {/* Campo Usuario */}
        <div className="login-campo">
          <label htmlFor="usuario">
            {esRegistro ? 'Nombre de usuario' : 'Usuario o correo'}
          </label>
          <input
            id="usuario"
            type="text"
            placeholder={esRegistro ? 'Ej: juan_perez' : 'Usuario o correo'}
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            disabled={cargando}
            autoComplete={esRegistro ? 'username' : 'username email'}
          />
        </div>

        {/* Campo Contraseña */}
        <div className="login-campo">
          <label htmlFor="contrasena">Contraseña</label>
          <input
            id="contrasena"
            type="password"
            placeholder={esRegistro ? 'Mínimo 4 caracteres' : 'Tu contraseña'}
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            disabled={cargando}
            autoComplete={esRegistro ? 'new-password' : 'current-password'}
          />
        </div>

        {/* Botón de acción */}
        <button type="submit" className="login-boton" disabled={cargando}>
          {cargando
            ? (esRegistro ? 'Creando cuenta...' : 'Validando...')
            : (esRegistro ? 'Crear cuenta'      : 'Ingresar')}
        </button>

        {/* Enlace alternativo */}
        <p className="login-subtitulo" style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
          {esRegistro ? (
            <>¿Ya tienes cuenta?{' '}
              <button type="button" className="login-link" onClick={() => cambiarModo('login')}>
                Inicia sesion
              </button>
            </>
          ) : (
            <>¿No tienes cuenta?{' '}
              <button type="button" className="login-link" onClick={() => cambiarModo('registro')}>
                Registrate
              </button>
            </>
          )}
        </p>
      </form>
    </div>
  )
}
