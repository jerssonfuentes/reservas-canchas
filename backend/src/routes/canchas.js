import express from "express";
import { getCanchas, createCancha } from "../controllers/canchasController.js";

const router = express.Router();

// Obtener todas las canchas
router.get("/", getCanchas);

// Crear una cancha
router.post("/", createCancha);

export default router;
