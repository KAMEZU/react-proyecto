// =======================================================
// CAPA DE DATOS del FRONTEND
// -------------------------------------------------------
// Desde el navegador NO se puede conectar directo a MySQL.
// Este DAO consume la API REST del backend Express.
// =======================================================

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001"

async function postJSON(ruta, cuerpo) {
  let respuesta
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo),
    })
  } catch {
    throw new Error("No se pudo contactar al servidor. Revisa la conexion.")
  }

  const datos = await respuesta.json().catch(() => ({}))
  if (!respuesta.ok) {
    throw new Error(datos.mensaje || "Error en el servidor.")
  }
  return datos
}

// POST /api/usuarios/login
export async function buscarPorCredenciales(usuario, contrasena) {
  const datos = await postJSON("/api/usuarios/login", { usuario, contrasena })
  return datos.usuario || null
}

// POST /api/usuarios/registrar
export async function crearUsuario({ correo, usuario, contrasena }) {
  const datos = await postJSON("/api/usuarios/registrar", { correo, usuario, contrasena })
  return datos.usuario
}
