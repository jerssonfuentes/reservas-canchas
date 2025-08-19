const mongoose = require("mongoose");

const reservaSchema = new mongoose.Schema({
  cancha: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cancha",
    required: true,
  },
  usuario: {
    type: String, // puedes cambiarlo por ref a un modelo Usuario si lo implementas
    required: true,
    trim: true,
  },
  fecha: {
    type: Date,
    required: true,
  },
  horaInicio: {
    type: String,
    required: true,
  },
  horaFin: {
    type: String,
    required: true,
  },
  estado: {
    type: String,
    enum: ["pendiente", "confirmada", "cancelada"],
    default: "pendiente",
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("Reserva", reservaSchema);
