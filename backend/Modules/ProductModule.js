const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  contactNumber: { type: String, required: true },
  email: { type: String, required: true },
  cuisine: { type: [String], required: true },
  openingTime: { type: String, required: true },
  closingTime: { type: String, required: true },
  images: { type: String, required: true },
  menu: [
    {
      name: { type: String, required: true },
      description: { type: String, required: true },
      price: { type: Number, required: true },
      category: { type: String, required: true },
      available: { type: Boolean, default: true }
    }
  ]
});

const Restaurant = mongoose.model('product', productSchema);

module.exports = Restaurant;
