const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: {
      type: String,
      required: true,
      enum: [
        "jabones",
        "velas",
        "cosmetica",
        "moldes",
        "envases",
        "flores-secas",
        "kits",
        "madera",
      ],
    },
    subcategory: { type: String },
    images: [{ type: String }],
    stock: { type: Number, default: 0 },
    sku: { type: String, unique: true },
    rating: { type: Number, default: 0 },
    reviews: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        rating: Number,
        comment: String,
        date: { type: Date, default: Date.now },
      },
    ],
    featured: { type: Boolean, default: false },
    tags: [{ type: String }],
    weight: { type: Number }, // en gramos
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
