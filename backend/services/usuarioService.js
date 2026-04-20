// =======================================================
// CAPA DE NEGOCIO (Service)
// -------------------------------------------------------
// Valida reglas del dominio y coordina al DAO.
// =======================================================

const dao = require("../dao/usuarioDAO")

const RE_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function limpiar(v) {
  return typeof v === "string" ? v.trim() : ""
}

async function autenticar(identificador, contrasena) {
  const id = limpiar(identificador)
  const pwd = contrasena || ""

  if (!id) throw new Error("El usuario o correo es obligatorio.")
  if (!pwd) throw new Error("La contrasena es obligatoria.")
  if (id.length < 3) throw new Error("El usuario o correo debe tener al menos 3 caracteres.")
  if (pwd.length < 4) throw new Error("La contrasena debe tener al menos 4 caracteres.")

  const encontrado = await dao.buscarPorCredenciales(id, pwd)
  if (!encontrado) throw new Error("Usuario o contrasena incorrectos.")

  return {
    id: encontrado.id,
    correo: encontrado.correo,
    usuario: encontrado.usuario,
    nombre: encontrado.nombre,
  }
}

async function registrar({ correo, usuario, contrasena }) {
  const c = limpiar(correo).toLowerCase()
  const u = limpiar(usuario)
  const pwd = contrasena || ""

  // Validaciones de negocio
  if (!c) throw new Error("El correo es obligatorio.")
  if (!RE_CORREO.test(c)) throw new Error("El correo no tiene un formato valido.")
  if (!u) throw new Error("El usuario es obligatorio.")
  if (u.length < 3) throw new Error("El usuario debe tener al menos 3 caracteres.")
  if (u.length > 50) throw new Error("El usuario no puede superar los 50 caracteres.")
  if (!pwd) throw new Error("La contrasena es obligatoria.")
  if (pwd.length < 4) throw new Error("La contrasena debe tener al menos 4 caracteres.")

  // Unicidad
  if (await dao.buscarPorCorreo(c)) {
    throw new Error("Ya existe una cuenta con ese correo.")
  }
  if (await dao.buscarPorUsuario(u)) {
    throw new Error("Ese nombre de usuario ya esta en uso.")
  }

  const id = await dao.insertar({
    correo: c,
    usuario: u,
    contrasena: pwd,
    nombre: u, // usamos el usuario como nombre visible por defecto
  })

  return { id, correo: c, usuario: u, nombre: u }
}

module.exports = { autenticar, registrar }
