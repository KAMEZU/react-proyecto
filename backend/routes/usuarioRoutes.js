// =======================================================
// CAPA DE PRESENTACION (Rutas)
// =======================================================

const express = require("express")
const ctrl = require("../controllers/usuarioController")

const router = express.Router()

router.post("/login",    ctrl.login)
router.post("/registrar", ctrl.registrar)

module.exports = router
