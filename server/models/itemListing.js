const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  type: String,
  rentUnit: String,
  sellerEmail: String,
  sellerName: String,
  imageUrl: String,
  buyerEmail: String,
  buyerName: String,
  status: { type: String, default: 'available' }
}, { timestamps: true });

module.exports = mongoose.model('Listing', listingSchema);
