import React, { useState } from "react";
import api from "../api";

export default function ReservaForm({ canchas, onReservaCreada }) {
  const [form, setForm] = useState({
    nombreCliente: "",
    fecha: "",
    horaInicio: "",
    horaFin: "",
    idCancha: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/reservas", form);
      onReservaCreada();
      setForm({ nombreCliente: "", fecha: "", horaInicio: "", horaFin: "", idCancha: "" });
    } catch (error) {
      alert(error.response?.data?.message || "Error al crear la reserva");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="nombreCliente"
        placeholder="Tu nombre"
        value={form.nombreCliente}
        onChange={handleChange}
        required
      />
      <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required />
      <input type="time" name="horaInicio" value={form.horaInicio} onChange={handleChange} required />
      <input type="time" name="horaFin" value={form.horaFin} onChange={handleChange} required />
      <select name="idCancha" value={form.idCancha} onChange={handleChange} required>
        <option value="">Seleccionar cancha</option>
        {canchas.map((c) => (
          <option key={c._id} value={c._id}>
            {c.nombre} ({c.tipo})
          </option>
        ))}
      </select>
      <button type="submit">Reservar</button>
    </form>
  );
}
