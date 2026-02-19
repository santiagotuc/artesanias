const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Cargar variables de entorno
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/products", require("./routes/products"));
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/orders', require('./routes/orders'));

// Ruta de prueba
app.get("/api/test", (req, res) => {
  res.json({
    message: "¡Servidor GP Artesanías funcionando!",
    dbStatus:
      mongoose.connection.readyState === 1 ? "Conectado" : "Desconectado",
  });
});

// Conexión a MongoDB Atlas
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB Atlas conectado exitosamente");

    // Iniciar servidor solo si la DB conecta
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error conectando a MongoDB:", error.message);
    console.log("💡 Verifica:");
    console.log("   1. Que la URI en .env sea correcta");
    console.log("   2. Que tu IP esté en la whitelist de MongoDB Atlas");
    console.log("   3. Que el usuario y password sean correctos");
    process.exit(1);
  }
};

connectDB();
