// testMongo.js
require("dotenv").config();
const mongoose = require("mongoose");

const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ Conectado correctamente a MongoDB Atlas");
  return mongoose.connection.db.listCollections().toArray();
})
.then(collections => {
  console.log("📂 Colecciones en la base de datos:");
  collections.forEach(col => console.log(" -", col.name));
  mongoose.connection.close();
})
.catch(err => {
  console.error("❌ Error al conectar a MongoDB Atlas:", err);
});

