import { body } from "express-validator";

export const createCanchaValidator = [
  body("nombre")
    .notEmpty().withMessage("El nombre de la cancha es obligatorio"),
  body("tipo")
    .notEmpty().withMessage("El tipo de cancha es obligatorio"),
  body("precioHora")
    .isNumeric().withMessage("El precio por hora debe ser numérico"),
];

export const updateCanchaValidator = [
  body("nombre")
    .optional()
    .notEmpty().withMessage("El nombre no puede estar vacío"),
  body("tipo")
    .optional()
    .notEmpty().withMessage("El tipo no puede estar vacío"),
  body("precioHora")
    .optional()
    .isNumeric().withMessage("El precio por hora debe ser numérico"),
];

