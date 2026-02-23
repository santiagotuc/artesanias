const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { auth } = require("../middleware/auth"); // ← Desestructuración { auth }

// ... resto de las rutas

// POST /api/products - Crear producto (Admin)
router.post("/", auth, async (req, res) => {
  // ← auth es función
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/products/:id - Actualizar producto (Admin)
router.put("/:id", auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/products/:id - Eliminar producto (Admin)
router.delete("/:id", auth, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
