import { body } from "express-validator";

export const createReservaValidator = [
  body("canchaId")
    .notEmpty().withMessage("La cancha es obligatoria"),
  body("usuarioId")
    .notEmpty().withMessage("El usuario es obligatorio"),
  body("fecha")
    .isISO8601().withMessage("La fecha debe tener formato válido (YYYY-MM-DD)"),
  body("horaInicio")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("La hora de inicio debe estar en formato HH:mm"),
  body("horaFin")
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("La hora de fin debe estar en formato HH:mm"),
];

export const updateReservaValidator = [
  body("fecha")
    .optional()
    .isISO8601().withMessage("La fecha debe tener formato válido (YYYY-MM-DD)"),
  body("horaInicio")
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("La hora de inicio debe estar en formato HH:mm"),
  body("horaFin")
    .optional()
    .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .withMessage("La hora de fin debe estar en formato HH:mm"),
];
