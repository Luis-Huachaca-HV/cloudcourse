const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 5000;

// Conexión a MongoDB con usuario y contraseña
mongoose.connect("mongodb://db:27017/mydb", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error("❌ Error de conexión:", err));

app.get("/", (req, res) => {
  res.send("Hola desde el backend 🚀");
});

app.listen(PORT, () => {
  console.log(`Backend escuchando en puerto ${PORT}`);
});
