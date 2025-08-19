import React from "react";

export default function ReservasList({ reservas }) {
  return (
    <>
      <h2>Reservas</h2>
      <ul>
        {reservas.map((r) => (
          <li key={r._id}>
            {r.nombreCliente} reservó {r.cancha?.nombre} ({r.cancha?.tipo}) el{" "}
            {new Date(r.fecha).toLocaleDateString()} de {r.horaInicio} a {r.horaFin}
          </li>
        ))}
      </ul>
    </>
  );
}
