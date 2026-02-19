// server/controllers/reviewController.js
exports.addReview = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    const product = await Product.findById(productId);

    // Verificar si el usuario compró el producto
    const hasOrdered = await Order.findOne({
      user: req.user.id,
      "items.product": productId,
      orderStatus: "delivered",
    });

    if (!hasOrdered) {
      return res
        .status(403)
        .json({ message: "Debes comprar el producto para dejar una reseña" });
    }

    const review = {
      user: req.user.id,
      rating,
      comment,
    };

    product.reviews.push(review);

    // Recalcular rating promedio
    const avgRating =
      product.reviews.reduce((acc, item) => acc + item.rating, 0) /
      product.reviews.length;
    product.rating = avgRating;

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
