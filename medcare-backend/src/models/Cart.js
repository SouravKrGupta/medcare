const CartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true
  },

  quantity: { type: Number, default: 1 }

}, { timestamps: true });

module.exports = mongoose.model("Cart", CartSchema);
