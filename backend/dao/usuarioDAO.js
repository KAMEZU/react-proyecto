// =======================================================
// CAPA DE DATOS (DAO)
// -------------------------------------------------------
// Unico lugar que ejecuta SQL.
// =======================================================

const { pool } = require("../config/db")

// SELECT por credenciales (el "usuario" puede ser el nick o el correo)
async function buscarPorCredenciales(identificador, contrasena) {
  const sql = `
    SELECT id, correo, usuario, nombre
      FROM usuarios
     WHERE (usuario = ? OR correo = ?)
       AND contrasena = ?
     LIMIT 1
  `
  const [filas] = await pool.query(sql, [identificador, identificador, contrasena])
  return filas[0] || null
}

async function buscarPorUsuario(usuario) {
  const sql = "SELECT id, usuario FROM usuarios WHERE usuario = ? LIMIT 1"
  const [filas] = await pool.query(sql, [usuario])
  return filas[0] || null
}

async function buscarPorCorreo(correo) {
  const sql = "SELECT id, correo FROM usuarios WHERE correo = ? LIMIT 1"
  const [filas] = await pool.query(sql, [correo])
  return filas[0] || null
}

async function insertar({ correo, usuario, contrasena, nombre }) {
  const sql = `
    INSERT INTO usuarios (correo, usuario, contrasena, nombre)
    VALUES (?, ?, ?, ?)
  `
  const [result] = await pool.query(sql, [correo, usuario, contrasena, nombre])
  return result.insertId
}

module.exports = {
  buscarPorCredenciales,
  buscarPorUsuario,
  buscarPorCorreo,
  insertar,
}
