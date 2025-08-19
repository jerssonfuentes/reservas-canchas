// controllers/canchaController.js
const Cancha = require("../models/Cancha");

// Obtener todas las canchas
exports.getCanchas = async (req, res) => {
  try {
    const canchas = await Cancha.find();
    res.json(canchas);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener las canchas", error });
  }
};

// Crear una cancha
exports.createCancha = async (req, res) => {
  try {
    const cancha = new Cancha(req.body);
    await cancha.save();
    res.status(201).json(cancha);
  } catch (error) {
    res.status(400).json({ message: "Error al crear la cancha", error });
  }
};

// Obtener una cancha por ID
exports.getCanchaById = async (req, res) => {
  try {
    const cancha = await Cancha.findById(req.params.id);
    if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });
    res.json(cancha);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener la cancha", error });
  }
};

// Actualizar una cancha
exports.updateCancha = async (req, res) => {
  try {
    const cancha = await Cancha.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });
    res.json(cancha);
  } catch (error) {
    res.status(400).json({ message: "Error al actualizar la cancha", error });
  }
};

// Eliminar una cancha
exports.deleteCancha = async (req, res) => {
  try {
    const cancha = await Cancha.findByIdAndDelete(req.params.id);
    if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });
    res.json({ message: "Cancha eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar la cancha", error });
  }
};
