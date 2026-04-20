// =======================================================
// CAPA DE NEGOCIO (Service) - Frontend
// -------------------------------------------------------
// Valida reglas antes de llamar al DAO.
// Las validaciones definitivas estan en el backend; estas
// son una primera barrera que ahorra viajes HTTP.
// =======================================================

import { buscarPorCredenciales, crearUsuario } from "../dao/usuarioDAO"

const RE_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function iniciarSesion(usuario, contrasena) {
  if (!usuario || usuario.trim() === "") throw new Error("El usuario o correo es obligatorio.")
  if (!contrasena || contrasena.trim() === "") throw new Error("La contrasena es obligatoria.")
  if (usuario.trim().length < 3) throw new Error("El usuario o correo debe tener al menos 3 caracteres.")
  if (contrasena.length < 4) throw new Error("La contrasena debe tener al menos 4 caracteres.")

  const encontrado = await buscarPorCredenciales(usuario.trim(), contrasena)
  if (!encontrado) throw new Error("Usuario o contrasena incorrectos.")
  return encontrado
}

export async function registrarUsuario({ correo, usuario, contrasena }) {
  const c = (correo || "").trim().toLowerCase()
  const u = (usuario || "").trim()
  const p = contrasena || ""

  if (!c) throw new Error("El correo es obligatorio.")
  if (!RE_CORREO.test(c)) throw new Error("El correo no tiene un formato valido.")
  if (!u) throw new Error("El usuario es obligatorio.")
  if (u.length < 3) throw new Error("El usuario debe tener al menos 3 caracteres.")
  if (!p) throw new Error("La contrasena es obligatoria.")
  if (p.length < 4) throw new Error("La contrasena debe tener al menos 4 caracteres.")

  return await crearUsuario({ correo: c, usuario: u, contrasena: p })
}

export function cerrarSesion() {
  localStorage.removeItem("autenticado")
  localStorage.removeItem("nombreUsuario")
}

export function guardarSesion(usuarioAutenticado) {
  localStorage.setItem("autenticado", "true")
  localStorage.setItem("nombreUsuario", usuarioAutenticado.nombre || usuarioAutenticado.usuario)
}

export function estaAutenticado() {
  return localStorage.getItem("autenticado") === "true"
}
