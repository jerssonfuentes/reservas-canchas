import "./style.css";
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [canchas, setCanchas] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [form, setForm] = useState({
    nombreCliente: "",
    fecha: "",
    horaInicio: "",
    horaFin: "",
    idCancha: ""
  });

  // Traer canchas y reservas al iniciar
  useEffect(() => {
    axios.get("http://localhost:5000/api/canchas")
      .then(res => setCanchas(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:5000/api/reservas")
      .then(res => setReservas(res.data))
      .catch(err => console.error(err));
  }, []);

  // Manejar cambios en el formulario
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  // Crear nueva reserva
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/reservas", form);
      const res = await axios.get("http://localhost:5000/api/reservas");
      setReservas(res.data);
      alert("Reserva creada con éxito ✅");
      setForm({ nombreCliente: "", fecha: "", horaInicio: "", horaFin: "", idCancha: "" });
    } catch (err) {
      console.error(err);
      alert("Error al crear la reserva ❌");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Reservas de Canchas Deportivas</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
        <input
          name="nombreCliente"
          placeholder="Tu nombre"
          value={form.nombreCliente}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="fecha"
          value={form.fecha}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="horaInicio"
          value={form.horaInicio}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="horaFin"
          value={form.horaFin}
          onChange={handleChange}
          required
        />
        <select
          name="idCancha"
          value={form.idCancha}
          onChange={handleChange}
          required
        >
          <option value="">Seleccionar cancha</option>
          {canchas.map(c => (
            <option key={c._id} value={c._id}>{c.nombre} - {c.tipo}</option>
          ))}
        </select>
        <button type="submit">Reservar</button>
      </form>

      <h2>Reservas existentes</h2>
      <ul>
        {reservas.map(r => {
          const cancha = canchas.find(c => c._id === r.idCancha);
          return (
            <li key={r._id}>
              {r.nombreCliente} reservó {cancha?.nombre || "Cancha"} ({cancha?.tipo || "-"}) el {new Date(r.fecha).toLocaleDateString()} de {r.horaInicio} a {r.horaFin}
            </li>
          )
        })}
      </ul>
    </div>
  );
}
