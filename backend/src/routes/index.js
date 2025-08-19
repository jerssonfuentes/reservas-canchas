// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/reservas-canchas", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Conectado a MongoDB"))
.catch((err) => console.error("❌ Error al conectar a MongoDB:", err));

// Rutas de prueba
app.get("/", (req, res) => {
  res.send("Servidor de Reservas de Canchas funcionando 🚀");
});

// Aquí puedes importar y usar tus rutas reales
// const reservasRoutes = require("./routes/reservas.routes");
// app.use("/api/reservas", reservasRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
