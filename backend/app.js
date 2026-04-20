// =======================================================
// app.js  -  Punto de entrada del backend Express
// =======================================================

require("dotenv").config()

const express = require("express")
const cors = require("cors")

const { probarConexion } = require("./config/db")
const usuarioRoutes = require("./routes/usuarioRoutes")

const app = express()

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }))
app.use(express.json())

// Healthcheck
app.get("/api/health", (_req, res) => res.json({ ok: true }))

// Rutas de usuarios (login, ...)
app.use("/api/usuarios", usuarioRoutes)

const PORT = Number(process.env.PORT) || 3001
app.listen(PORT, async () => {
  console.log(`[API] Escuchando en http://localhost:${PORT}`)
  await probarConexion()
})
