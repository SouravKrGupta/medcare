const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  name: { type: String, required: true },

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  },

  subcategoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subcategory",
    required: true
  },

  manufacturer: String,
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  expiryDate: Date,

  prescriptionRequired: { type: Boolean, default: false },

  dosage: String,
  uses: [String],
  sideEffects: [String],
  precautions: [String],

  imageUrl: String
}, { timestamps: true });

module.exports = mongoose.model("Medicine", MedicineSchema);
