const mongoose = require("mongoose");

const canchaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true,
  },
  ubicacion: {
    type: String,
    required: true,
    trim: true,
  },
  tipo: {
    type: String,
    enum: ["fútbol", "baloncesto", "tenis", "voleibol", "otro"],
    required: true,
  },
  precioHora: {
    type: Number,
    required: true,
  },
  disponibilidad: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("Cancha", canchaSchema);
