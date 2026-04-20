// =======================================================
// CAPA DE PRESENTACION (Controller)
// -------------------------------------------------------
// Traduce request/response HTTP  <->  llamadas al Service.
// =======================================================

const servicio = require("../services/usuarioService")

function manejarError(res, err) {
  // Errores de MySQL tienen  err.code  (ej: ER_DUP_ENTRY, ECONNREFUSED)
  const esDeNegocio = err instanceof Error && !err.code
  const status = esDeNegocio ? 400 : 500
  return res.status(status).json({ ok: false, mensaje: err.message })
}

async function login(req, res) {
  try {
    const { usuario, contrasena } = req.body || {}
    const autenticado = await servicio.autenticar(usuario, contrasena)
    return res.json({ ok: true, usuario: autenticado })
  } catch (err) {
    return manejarError(res, err)
  }
}

async function registrar(req, res) {
  try {
    const { correo, usuario, contrasena } = req.body || {}
    const creado = await servicio.registrar({ correo, usuario, contrasena })
    return res.status(201).json({ ok: true, usuario: creado })
  } catch (err) {
    return manejarError(res, err)
  }
}

module.exports = { login, registrar }
