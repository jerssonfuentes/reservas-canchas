import express from "express";
import {
  getReservas,
  createReserva,
  cancelarReserva,
} from "../controllers/reservasController.js";

const router = express.Router();

// Obtener todas las reservas
router.get("/", getReservas);

// Crear una reserva
router.post("/", createReserva);

// Cancelar una reserva por ID
router.delete("/:id", cancelarReserva);

export default router;
