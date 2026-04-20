// =======================================================
// Configuracion de la CONEXION a MySQL  (Slide 7 del PPT)
// -------------------------------------------------------
// Usa un POOL de conexiones (createPool) en lugar de
// createConnection para mejorar el rendimiento.
// Las credenciales viven en el archivo .env (no se suben
// a GitHub).
// =======================================================

const mysql = require("mysql2/promise")

const pool = mysql.createPool({
  host:            process.env.DB_HOST     || "127.0.0.1",
  port:            Number(process.env.DB_PORT) || 3306,
  user:            process.env.DB_USER     || "root",
  password:        process.env.DB_PASSWORD || "",
  database:        process.env.DB_NAME     || "mi_app_db",
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  waitForConnections: true,
  queueLimit: 0,
})

// Prueba la conexion al arrancar para dar feedback claro
async function probarConexion() {
  try {
    const conn = await pool.getConnection()
    await conn.ping()
    conn.release()
    console.log(
      `[DB] Conectado a MySQL en ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`
    )
  } catch (err) {
    console.error("[DB] ERROR conectando a MySQL:", err.code, "-", err.message)
    console.error("     Revisa tu archivo backend/.env (IP, usuario, clave, base de datos).")
  }
}

module.exports = { pool, probarConexion }
