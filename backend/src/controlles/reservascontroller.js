// controllers/reservaController.js
const Reserva = require("../models/Reserva");
const Cancha = require("../models/Cancha");

// Obtener todas las reservas
exports.getReservas = async (req, res) => {
  try {
    const reservas = await Reserva.find().populate("canchaId");
    res.json(reservas);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener las reservas", error });
  }
};

// Crear una reserva
exports.createReserva = async (req, res) => {
  try {
    const { canchaId, usuario, fecha, horaInicio, horaFin } = req.body;

    // Validar si la cancha existe
    const cancha = await Cancha.findById(canchaId);
    if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });

    // Validar disponibilidad
    const existeReserva = await Reserva.findOne({
      canchaId,
      fecha,
      $or: [
        { horaInicio: { $lt: horaFin }, horaFin: { $gt: horaInicio } }
      ]
    });

    if (existeReserva) {
      return res.status(400).json({ message: "La cancha ya está reservada en ese horario" });
    }

    const reserva = new Reserva({ canchaId, usuario, fecha, horaInicio, horaFin });
    await reserva.save();
    res.status(201).json(reserva);
  } catch (error) {
    res.status(400).json({ message: "Error al crear la reserva", error });
  }
};

// Obtener una reserva por ID
exports.getReservaById = async (req, res) => {
  try {
    const reserva = await Reserva.findById(req.params.id).populate("canchaId");
    if (!reserva) return res.status(404).json({ message: "Reserva no encontrada" });
    res.json(reserva);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener la reserva", error });
  }
};

// Cancelar una reserva
exports.deleteReserva = async (req, res) => {
  try {
    const reserva = await Reserva.findByIdAndDelete(req.params.id);
    if (!reserva) return res.status(404).json({ message: "Reserva no encontrada" });
    res.json({ message: "Reserva cancelada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al cancelar la reserva", error });
  }
};
