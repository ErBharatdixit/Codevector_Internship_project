const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Index to ensure fast filtering by category and sorting by _id (which inherently sorts by creation time)
productSchema.index({ category: 1, _id: -1 });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
