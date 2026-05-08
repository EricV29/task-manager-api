const express = require("express");
const router = express.Router();
const tareasController = require("../controllers/tareasControllers.js");
const { validarId } = require("../middlewares/validador.js");

// Simulamos una base de datos pequeña
let tareas = [{ id: 1, titulo: "Aprender modularización" }];

// Definimos quién hace qué, pero sin escribir la lógica aquí
router.get("/", tareasController.obtenerTareas);
router.post("/", tareasController.crearTarea);
router.put("/:id", validarId, tareasController.actualizarTarea);
router.delete("/:id", validarId, tareasController.eliminarTarea);

module.exports = router;
