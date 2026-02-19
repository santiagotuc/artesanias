const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: Number,
        price: Number,
      },
    ],
    shippingAddress: {
      street: String,
      city: String,
      province: String,
      zipCode: String,
    },
    paymentMethod: {
      type: String,
      enum: ["mercadopago", "transferencia", "efectivo"],
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
    orderStatus: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    totalAmount: Number,
    shippingCost: { type: Number, default: 0 },
    trackingNumber: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orderSchema);
